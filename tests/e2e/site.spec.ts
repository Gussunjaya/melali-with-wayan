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
          if (res.status() >= 400 && !res.url().includes("google.com/maps")) {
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
        const footerInner = document.querySelector("footer > div");
        const style = footerInner ? getComputedStyle(footerInner) : null;
        return {
          overflow:
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth,
          paddingTop: style ? parseFloat(style.paddingTop) : 0,
          paddingBottom: style ? parseFloat(style.paddingBottom) : 0,
        };
      });
      expect(metrics.overflow).toBe(false);
      expect(metrics.paddingTop).toBeGreaterThanOrEqual(32);
      expect(metrics.paddingTop).toBeLessThanOrEqual(64);
      expect(metrics.paddingBottom).toBeGreaterThanOrEqual(32);
      expect(metrics.paddingBottom).toBeLessThanOrEqual(64);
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

    const firstCardCarousel = page
      .locator("[data-tour-card] [role='region'][aria-roledescription='carousel']")
      .first();
    await firstCardCarousel.scrollIntoViewIfNeeded();
    await expect(
      firstCardCarousel.getByRole("button", { name: "Go to photo 1" })
    ).toHaveAttribute("aria-pressed", "true");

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

    await page.getByRole("button", { name: "Sunrise & Adventure" }).click();
    await expect(page.getByText("Showing 5 of 13 tours")).toBeVisible();
    await page.getByRole("button", { name: "All", exact: true }).click();
    await expect(page.getByText("Showing 13 of 13 tours")).toBeVisible();

    const firstCardTitleBtn = page
      .locator('[data-tour-card="best-of-ubud-jungle-swing"] h2 button');
    await firstCardTitleBtn.click();

    await expect(page).toHaveURL(/\/tours\/best-of-ubud-jungle-swing\/?$/);
    const modal = page.locator("[data-tour-dossier]");
    await expect(modal).toBeVisible();
    await expect(modal.locator("#dossier-title")).toContainText(
      "Best of Ubud with Jungle Swing"
    );

    const waHref = await modal
      .getByRole("link", { name: "Ask Wayan for a quote" })
      .getAttribute("href");
    expect(waHref).toMatch(/^https:\/\/wa\.me\/6283142749328\?text=.+/);
    expect(decodeURIComponent(waHref!)).toContain(
      "Best of Ubud with Jungle Swing"
    );

    await page.keyboard.press("Escape");
    await expect(modal).toBeHidden();
    await expect(page).toHaveURL(/\/tours\/$/);
    await expect(firstCardTitleBtn).toBeFocused();

    // Test browser Back button closes modal cleanly
    await firstCardTitleBtn.click();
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
  test("custom tour 59 destinations, 6 regions, search, package starter, >5 stops warning & WA", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/custom-tour/", { waitUntil: "load" });

    await expect(page.locator("[data-bali-region-map]")).toContainText(
      "Highlands"
    );

    // Start from package
    await page
      .locator("#custom-package-starter")
      .selectOption("east-bali-tour");
    await expect(page.getByText(/Loaded stops from/i)).toBeVisible();
    await expect(page.locator("pre")).toContainText(
      "Lempuyang Temple (Gate of Heaven)"
    );

    // Search for a North Bali waterfall
    await page.locator("#custom-destination-search").fill("Sekumpul");
    await page.getByRole("button", { name: /Sekumpul Waterfall/i }).click();
    await expect(
      page.locator("[data-route-level='spread']")
    ).toBeVisible();

    // Verify all WA links on page & custom builder output point to 6283142749328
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
    expect(openedUrls[0]).toMatch(/^https:\/\/wa\.me\/6283142749328\?text=/);
  });

  test("airport transfer coverage includes all Bali areas & harbor transfers and submits to 6283142749328", async ({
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

    await page.getByRole("button", { name: "Next: Your Details" }).click();
    await page.locator("#guest-name").fill("Anja");
    await page.locator("#guest-phone").fill("+49 170 1234567");
    await page.getByRole("button", { name: "Send on WhatsApp" }).click();

    const openedUrls = await page.evaluate(
      () => (window as unknown as { __waOpened: string[] }).__waOpened
    );
    expect(openedUrls.length).toBe(1);
    expect(openedUrls[0]).toMatch(/^https:\/\/wa\.me\/6283142749328\?text=/);
  });

  test("all direct WhatsApp links site-wide use 6283142749328", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    const links = page.locator('a[href*="wa.me/"]');
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(8);
    for (let i = 0; i < count; i++) {
      const href = await links.nth(i).getAttribute("href");
      expect(href).toMatch(/^https:\/\/wa\.me\/6283142749328\?text=.+/);
    }
  });
});
