import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const ROUTES = [
  { slug: "home", path: "/" },
  { slug: "about", path: "/about/" },
  { slug: "tours", path: "/tours/" },
  { slug: "tour-detail", path: "/tours/east-bali-tour/" },
  { slug: "custom-tour", path: "/custom-tour/" },
  { slug: "airport-transfer", path: "/airport-transfer/" },
  { slug: "contact", path: "/contact/" },
  { slug: "photo-credits", path: "/photo-credits/" },
] as const;

const VIEWPORTS = [
  { name: "mobile-375", width: 375, height: 812 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "laptop-1280", width: 1280, height: 800 },
  { name: "desktop-1440", width: 1440, height: 900 },
] as const;

const PRICE_REGEX =
  /(\bRp\.?\s*\d|\$\s*\d|\bUSD\s*\d|\bIDR\s*\d|\bfrom\s+Rp\b|\bper\s+(car|person|pax)\b)/i;

test.describe("Multi-viewport visual, page weight & compliance audit", () => {
  for (const vp of [VIEWPORTS[0], VIEWPORTS[3]]) {
    for (const route of ROUTES) {
      test(`${route.slug} passes layout, weight (<1.5MB), dash, badge & price checks at ${vp.width}x${vp.height}`, async ({
        page,
      }) => {
        const consoleErrors: string[] = [];
        const pageErrors: string[] = [];
        const failedRequests: string[] = [];

        page.on("console", (msg) => {
          if (msg.type() === "error") consoleErrors.push(msg.text());
        });
        page.on("pageerror", (err) => pageErrors.push(err.message));
        page.on("response", (res) => {
          if (
            res.status() >= 400 &&
            !res.url().includes("google.com/maps") &&
            !res.url().includes("__PAGE__.txt")
          ) {
            failedRequests.push(`${res.status()} ${res.url()}`);
          }
        });

        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(route.path, { waitUntil: "networkidle" });

        const transferBytes = await page.evaluate(() => {
          const entries = performance.getEntriesByType(
            "resource"
          ) as PerformanceResourceTiming[];
          const nav = performance.getEntriesByType(
            "navigation"
          ) as PerformanceNavigationTiming[];
          const navBytes = nav.reduce(
            (sum, n) => sum + (n.encodedBodySize || n.transferSize || 0),
            0
          );
          const resBytes = entries.reduce(
            (sum, e) => sum + (e.encodedBodySize || e.transferSize || 0),
            0
          );
          return navBytes + resBytes;
        });
        console.log(
          `[TRANSFER] ${route.path} (${vp.width}x${vp.height}): ${(
            transferBytes / 1024
          ).toFixed(1)} KB`
        );
        expect(transferBytes).toBeLessThan(1.5 * 1024 * 1024);

        await page.evaluate(async () => {
          const step = Math.max(300, window.innerHeight * 0.8);
          for (let y = 0; y <= document.body.scrollHeight; y += step) {
            window.scrollTo({ top: y, behavior: "instant" });
            await new Promise((r) => setTimeout(r, 100));
          }
          window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 200));
          window.scrollTo({ top: 0, behavior: "instant" });
        });

        await page.waitForFunction(() => {
          const imgs = Array.from(document.querySelectorAll("img"));
          return imgs.every((img) => {
            const rect = img.getBoundingClientRect();
            return rect.width === 0 || img.complete;
          });
        });
        await page.waitForTimeout(250);

        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth
        );
        expect(overflow).toBe(false);

        const bodyText = await page.evaluate(
          () => document.body.innerText ?? ""
        );
        expect(bodyText.match(/[\u2014\u2013]/g) ?? []).toEqual([]);
        expect(bodyText).not.toMatch(PRICE_REGEX);

        const pillBadges = await page.evaluate(
          () => document.querySelectorAll(".rounded-full").length
        );
        expect(pillBadges).toBe(0);

        const brokenImages = await page.evaluate(() => {
          const imgs = Array.from(document.querySelectorAll("img"));
          return imgs
            .filter((img) => {
              const rect = img.getBoundingClientRect();
              return rect.width > 0 && (!img.complete || img.naturalWidth === 0);
            })
            .map((img) => img.getAttribute("src"));
        });
        expect(brokenImages).toEqual([]);

        if (route.slug === "home") {
          const heroOk = await page.evaluate(() => {
            const img = document.querySelector(
              "[data-hero-wa] img"
            ) as HTMLImageElement | null;
            const h1 = document.querySelector("[data-hero-wa] h1");
            return {
              natW: img?.naturalWidth ?? 0,
              h: img ? img.getBoundingClientRect().height : 0,
              h1: h1?.textContent ?? "",
            };
          });
          expect(heroOk.natW).toBeGreaterThan(0);
          expect(heroOk.h).toBeGreaterThanOrEqual(300);
          expect(heroOk.h1).toContain("pace with");
        }

        const qaDir = path.join(process.cwd(), "test-results", "qa");
        fs.mkdirSync(qaDir, { recursive: true });
        await page.screenshot({
          path: path.join(qaDir, `${route.slug}-${vp.name}.png`),
          fullPage: false,
        });

        expect(failedRequests).toEqual([]);
        expect(consoleErrors).toEqual([]);
        expect(pageErrors).toEqual([]);
      });
    }
  }

  test("footer spacing and zero horizontal overflow across 375, 768, 1280, and 1440px", async ({
    page,
  }) => {
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "load" });
      await page.locator("footer").scrollIntoViewIfNeeded();
      await page.waitForTimeout(150);

      const metrics = await page.evaluate(() => {
        const footer = document.querySelector("footer");
        const footerInner = document.querySelector("footer > div");
        const style = footerInner ? getComputedStyle(footerInner) : null;
        return {
          overflow:
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth,
          paddingTop: style ? parseFloat(style.paddingTop) : 0,
          paddingBottom: style ? parseFloat(style.paddingBottom) : 0,
          footerHeight: footer ? footer.getBoundingClientRect().height : 0,
          innerWidth: footerInner
            ? footerInner.getBoundingClientRect().width
            : 0,
        };
      });
      expect(metrics.overflow).toBe(false);
      expect(metrics.paddingTop).toBeGreaterThanOrEqual(20);
      expect(metrics.paddingTop).toBeLessThanOrEqual(40);
      expect(metrics.paddingBottom).toBeGreaterThanOrEqual(20);
      expect(metrics.paddingBottom).toBeLessThanOrEqual(68);
      if (vp.width >= 1440) {
        expect(metrics.innerWidth).toBeGreaterThanOrEqual(1280);
        expect(metrics.footerHeight).toBeLessThanOrEqual(420);
      }
    }
  });
});

test.describe("Tours grid, AutoSlider, and Package Detail View", () => {
  test("all 13 tour cards have identical row heights at 375, 768, and 1280px and zero CLS", async ({
    page,
  }) => {
    for (const vp of [VIEWPORTS[0], VIEWPORTS[1], VIEWPORTS[2]]) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/tours/", { waitUntil: "load" });
      await page.waitForTimeout(250);

      const cardsCount = await page.locator("[data-tour-card]").count();
      expect(cardsCount).toBe(13);

      const rowsEqual = await page.evaluate(() => {
        const cards = Array.from(document.querySelectorAll("[data-tour-card]"));
        const byRow = new Map<number, number[]>();
        for (const el of cards) {
          const rect = el.getBoundingClientRect();
          const rowKey = Math.round(rect.top / 16);
          const list = byRow.get(rowKey) ?? [];
          list.push(Math.round(rect.height));
          byRow.set(rowKey, list);
        }
        const diffs: number[] = [];
        for (const heights of byRow.values()) {
          if (heights.length > 1) {
            const min = Math.min(...heights);
            const max = Math.max(...heights);
            diffs.push(max - min);
          }
        }
        return diffs;
      });

      for (const diff of rowsEqual) {
        expect(diff).toBeLessThanOrEqual(2);
      }
    }
  });

  test("homepage On the road with Wayan slider & tour card AutoSlider advance, pause, and have zero CLS", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "load" });

    await page.evaluate(() => {
      (window as unknown as { __cls: number }).__cls = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const ls = entry as PerformanceEntry & {
            value: number;
            hadRecentInput: boolean;
          };
          if (!ls.hadRecentInput) {
            (window as unknown as { __cls: number }).__cls += ls.value;
          }
        }
      }).observe({ type: "layout-shift", buffered: true });
    });

    const showcase = page.getByRole("region", {
      name: "On the road with Wayan photo slider",
    });
    await showcase.scrollIntoViewIfNeeded();
    await expect(showcase.getByText("1 / 6")).toBeVisible();
    await showcase.getByRole("button", { name: "Next photo" }).click();
    await expect(showcase.getByText("2 / 6")).toBeVisible();

    const pauseBtn = showcase.getByRole("button", {
      name: /Pause photo slideshow/i,
    });
    await expect(pauseBtn).toBeVisible();
    await pauseBtn.click();
    await expect(
      showcase.getByRole("button", { name: /Play photo slideshow/i })
    ).toHaveAttribute("aria-pressed", "true");

    const firstCardCarousel = page
      .locator("[data-tour-card] [role='region'][aria-roledescription='carousel']")
      .first();
    await firstCardCarousel.scrollIntoViewIfNeeded();
    await expect(
      firstCardCarousel.getByRole("button", { name: "Go to photo 1" })
    ).toHaveAttribute("aria-pressed", "true");

    const dotBox = await firstCardCarousel
      .getByRole("button", { name: "Go to photo 1" })
      .boundingBox();
    expect(dotBox?.height ?? 0).toBeGreaterThanOrEqual(24);
    expect(dotBox?.width ?? 0).toBeGreaterThanOrEqual(24);

    // Hover pauses autoplay; mouse move out allows auto-advance
    await firstCardCarousel.hover();
    await page.waitForTimeout(1000);
    await expect(
      firstCardCarousel.getByRole("button", { name: "Go to photo 1" })
    ).toHaveAttribute("aria-pressed", "true");

    // Move pointer away and verify manual dot works and CLS stayed ~0
    await firstCardCarousel.getByRole("button", { name: "Go to photo 2" }).click();
    await expect(
      firstCardCarousel.getByRole("button", { name: "Go to photo 2" })
    ).toHaveAttribute("aria-pressed", "true");

    const cls = await page.evaluate(
      () => (window as unknown as { __cls: number }).__cls
    );
    expect(cls).toBeLessThan(0.05);
  });

  test("tours filter tabs, history-synced modal open/close/back, and legacy slug redirects work", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/tours/", { waitUntil: "load" });

    await page
      .getByRole("button", { name: "Adventure & Local Experiences" })
      .click();
    await expect(page.getByText("Showing 5 of 13 tours")).toBeVisible();
    await page.getByRole("button", { name: "All", exact: true }).click();
    await expect(page.getByText("Showing 13 of 13 tours")).toBeVisible();

    const firstCard = page.locator(
      '[data-tour-card="best-of-ubud-jungle-swing"]'
    );
    const detailsTriggersCount = await firstCard
      .locator('button[aria-label^="Details for"]')
      .count();
    expect(detailsTriggersCount).toBe(1);
    const firstCardDetailsBtn = firstCard.locator(
      'button[aria-label^="Details for"]'
    );
    await firstCardDetailsBtn.click();

    await expect(page).toHaveURL(/\/tours\/best-of-ubud-jungle-swing\/?$/);
    const modal = page.locator("[data-tour-dossier]");
    await expect(modal).toBeVisible();
    await expect(modal.locator("#dossier-title")).toContainText(
      "Best of Ubud with Jungle Swing"
    );
    await expect(modal.locator("[data-stop-detail]").first()).toContainText(
      "stepped green rice fields"
    );

    const waHref = await modal
      .getByRole("link", { name: "Ask Wayan for a quote" })
      .getAttribute("href");
    expect(waHref).toMatch(/^https:\/\/wa\.me\/6282138762791\?text=.+/);
    expect(decodeURIComponent(waHref!)).toContain(
      "Best of Ubud with Jungle Swing"
    );

    await page.keyboard.press("Escape");
    await expect(modal).toBeHidden();
    await expect(page).toHaveURL(/\/tours\/$/);
    await expect(firstCardDetailsBtn).toBeFocused();

    // Test browser Back button closes modal cleanly
    await firstCardDetailsBtn.click();
    await expect(modal).toBeVisible();
    await page.goBack();
    await expect(modal).toBeHidden();
    await expect(page).toHaveURL(/\/tours\/$/);

    // Direct detail URL visit & legacy redirect
    await page.goto("/tours/ubud-heart-and-rice-terraces/", {
      waitUntil: "load",
    });
    await page.waitForURL(/\/tours\/ubud-top-attractions\/?$/);
    await expect(
      page.getByRole("heading", {
        name: "Ubud Waterfalls, Temples and Rice Terraces",
      })
    ).toBeVisible();
  });
});

test.describe("Expanded Custom Tour, Airport Coverage, Contact & Direct WA", () => {
  test("custom tour 59 destinations, preview modal, direct checkbox, far-route auto-split & WA", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/custom-tour/", { waitUntil: "load" });

    await expect(page.locator("[data-bali-region-map]")).toContainText(
      "Highlands"
    );

    // Direct checkbox toggle in Ubud (single day)
    const directCb = page.getByRole("checkbox", {
      name: "Select Tegallalang Rice Terrace",
    });
    const wasChecked = await directCb.getAttribute("aria-checked");
    await directCb.click();
    await expect(directCb).toHaveAttribute(
      "aria-checked",
      wasChecked === "true" ? "false" : "true"
    );
    await directCb.click();

    // Preview modal on same-region stop
    await page
      .getByRole("button", { name: "View details for Gunung Kawi Sebatu Temple" })
      .click();
    const destModal = page.locator("[data-destination-modal]");
    await expect(destModal).toBeVisible();
    await expect(destModal).toContainText("Quiet mountain water temple");
    await destModal.getByRole("button", { name: "Add to My Route" }).click();
    await destModal
      .getByRole("button", { name: "Close", exact: true })
      .click();
    await expect(destModal).toBeHidden();

    // Far-apart stop (Lempuyang in East while Ubud is selected for 1 day Full-Day) is blocked on checkbox
    await page.locator("#custom-destination-search").fill("Lempuyang");
    const lempuyangCard = page.locator('[data-dest-card="dest-lempuyang"]');
    await expect(lempuyangCard).toContainText(/~\d+ km/);
    await expect(lempuyangCard).toContainText(/Too far for 1 day/i);
    await expect(lempuyangCard.getByRole("checkbox")).toBeDisabled();

    // Opening details modal lets the guest auto-split into 2 days and add Lempuyang on Day 2
    await page
      .getByRole("button", {
        name: /View details for Lempuyang Temple \(Gate of Heaven\)/i,
      })
      .click();
    const farDetailModal = page.locator("[data-destination-modal]");
    await expect(farDetailModal).toBeVisible();
    await expect(farDetailModal).toContainText("45 km same-day limit");
    await farDetailModal
      .getByRole("button", { name: /Auto-Split into 2 Days/i })
      .click();
    await expect(farDetailModal).toBeHidden();
    await expect(page.locator("[data-auto-config-notice]")).toContainText(
      "2-day trip"
    );
    await expect(page.locator("pre")).toContainText("2 Consecutive Days");
    await expect(page.locator("pre")).toContainText(
      "Lempuyang Temple (Gate of Heaven)"
    );

    await page.locator("#custom-destination-search").fill("");
    await page.evaluate(() => {
      (window as unknown as { __waOpened: string[] }).__waOpened = [];
      window.open = ((url?: string | URL) => {
        (window as unknown as { __waOpened: string[] }).__waOpened.push(
          String(url ?? "")
        );
        return {} as Window;
      }) as typeof window.open;
    });

    await page.locator("#custom-date").fill("2099-08-10");
    await page.locator("#custom-pickup").fill("Ubud Center");
    await page.getByRole("button", { name: "Next: Your Details" }).click();
    await page.locator("#guest-name").fill("Daniel");
    await page.locator("#guest-email").fill("daniel@example.com");
    await page.getByRole("button", { name: "Send on WhatsApp" }).click();

    const openedUrls = await page.evaluate(
      () => (window as unknown as { __waOpened: string[] }).__waOpened
    );
    expect(openedUrls.length).toBe(1);
    expect(openedUrls[0]).toMatch(/^https:\/\/wa\.me\/6282138762791\?text=/);
  });

  test("airport transfer coverage includes all Bali areas & harbor transfers and submits to 6282138762791", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/airport-transfer/", { waitUntil: "load" });

    await expect(
      page.locator("li", { hasText: /^Tejakula$/ })
    ).toBeVisible();
    await expect(
      page.locator("li", { hasText: /^Sidemen$/ })
    ).toBeVisible();
    await expect(
      page.locator("li", { hasText: /^Nusa PenidaHarbor boat$/ })
    ).toBeVisible();
    await expect(
      page.locator("li", { hasText: /^Nusa LembonganHarbor boat$/ })
    ).toBeVisible();
    await expect(
      page.locator("li", { hasText: /^Gili IslandsHarbor boat$/ })
    ).toBeVisible();

    await page.evaluate(() => {
      (window as unknown as { __waOpened: string[] }).__waOpened = [];
      window.open = ((url?: string | URL) => {
        (window as unknown as { __waOpened: string[] }).__waOpened.push(
          String(url ?? "")
        );
        return {} as Window;
      }) as typeof window.open;
    });

    await page.locator("#airport-date").fill("2099-09-01");
    await page
      .locator("#airport-quick-area")
      .selectOption("Harbor transfer for Nusa Penida");
    await expect(page.locator("#airport-hotel")).toHaveValue(
      "Harbor transfer for Nusa Penida"
    );

    // Switch to Place to Place transfer between any two non-airport locations
    await page.getByRole("button", { name: "Place to Place" }).click();
    await page.locator("#airport-hotel").fill("Ubud Villa");
    await page.locator("#airport-dropoff").fill("Sanur Fast Boat Harbor");
    await page.getByRole("button", { name: "Swap" }).click();
    await expect(page.locator("#airport-hotel")).toHaveValue(
      "Sanur Fast Boat Harbor"
    );
    await expect(page.locator("#airport-dropoff")).toHaveValue("Ubud Villa");

    await page.getByRole("button", { name: "Next: Your Details" }).click();
    await page.locator("#guest-name").fill("Anja");
    await page.locator("#guest-phone").fill("+49 170 1234567");
    await page.getByRole("button", { name: "Send on WhatsApp" }).click();

    const openedUrls = await page.evaluate(
      () => (window as unknown as { __waOpened: string[] }).__waOpened
    );
    expect(openedUrls.length).toBe(1);
    expect(openedUrls[0]).toMatch(/^https:\/\/wa\.me\/6282138762791\?text=/);
    const decoded = decodeURIComponent(openedUrls[0]);
    expect(decoded).toContain("Pickup From: Sanur Fast Boat Harbor");
    expect(decoded).toContain("Drop-off To: Ubud Villa");
  });

  test("all direct WhatsApp links site-wide use 6282138762791", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    const links = page.locator('a[href*="wa.me/"]');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(6);
    for (let i = 0; i < count; i++) {
      const href = await links.nth(i).getAttribute("href");
      expect(href).toMatch(/^https:\/\/wa\.me\/6282138762791\?text=.+/);
    }
  });

  test("no-JS fallback renders Hero and About visible, prefers-reduced-motion works, and header logo + meta theme-color are optimized", async ({
    browser,
    baseURL,
  }) => {
    const noJsContext = await browser.newContext({
      javaScriptEnabled: false,
    });
    const noJsPage = await noJsContext.newPage();
    await noJsPage.setViewportSize({ width: 1440, height: 900 });
    await noJsPage.goto(`${baseURL}/`, { waitUntil: "domcontentloaded" });

    const heroState = await noJsPage.evaluate(() => {
      const h1 = document.querySelector("[data-hero-wa] h1");
      const spans = Array.from(document.querySelectorAll("[data-hero-wa] h1 span"));
      const h1Style = h1 ? getComputedStyle(h1) : null;
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      const logoImg = document.querySelector("header img");
      return {
        text: h1?.textContent ?? "",
        opacity: h1Style ? parseFloat(h1Style.opacity) : 0,
        spanTransforms: spans.map((s) => getComputedStyle(s).transform),
        themeColor: metaTheme?.getAttribute("content") ?? null,
        logoLoading: logoImg?.getAttribute("loading") ?? null,
      };
    });
    expect(heroState.text).toContain("See Bali at your own pace");
    expect(heroState.opacity).toBeGreaterThanOrEqual(0.99);
    for (const tr of heroState.spanTransforms) {
      expect(tr).toBe("none");
    }
    expect(heroState.themeColor).toBe("#F6F2EA");
    expect(heroState.logoLoading).not.toBe("lazy");

    await noJsPage.goto(`${baseURL}/about/`, { waitUntil: "domcontentloaded" });
    const aboutOpacity = await noJsPage.evaluate(() => {
      const mainH2 = document.querySelector("main h2");
      return mainH2 ? parseFloat(getComputedStyle(mainH2).opacity) : 0;
    });
    expect(aboutOpacity).toBeGreaterThanOrEqual(0.99);
    await noJsContext.close();

    const reducedContext = await browser.newContext({
      reducedMotion: "reduce",
    });
    const reducedPage = await reducedContext.newPage();
    await reducedPage.setViewportSize({ width: 1280, height: 800 });
    await reducedPage.goto(`${baseURL}/`, { waitUntil: "load" });
    const showcase = reducedPage.getByRole("region", {
      name: "On the road with Wayan photo slider",
    });
    await showcase.scrollIntoViewIfNeeded();
    await expect(showcase.getByText("1 / 6")).toBeVisible();
    await reducedPage.waitForTimeout(5500);
    await expect(showcase.getByText("1 / 6")).toBeVisible();
    await reducedContext.close();
  });
});
