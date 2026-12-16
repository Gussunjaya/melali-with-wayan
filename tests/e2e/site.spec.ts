import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const ROUTES = [
  { slug: "home", path: "/" },
  { slug: "about", path: "/about/" },
  { slug: "tours", path: "/tours/" },
  { slug: "custom-tour", path: "/custom-tour/" },
  { slug: "airport-transfer", path: "/airport-transfer/" },
  { slug: "contact", path: "/contact/" },
] as const;

const VIEWPORTS = [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1440, height: 900 },
] as const;

test.describe("Visual & layout checks across all 6 routes", () => {
  for (const vp of VIEWPORTS) {
    for (const route of ROUTES) {
      test(`${route.slug} renders cleanly at ${vp.name} (${vp.width}x${vp.height})`, async ({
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
        await page.goto(route.path, { waitUntil: "load" });

        // Scroll through page so lazy-loaded images and reveal sections trigger cleanly
        await page.evaluate(async () => {
          const step = Math.max(300, window.innerHeight * 0.8);
          for (let y = 0; y <= document.body.scrollHeight; y += step) {
            window.scrollTo({ top: y, behavior: "instant" });
            await new Promise((r) => setTimeout(r, 120));
          }
          window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 200));
          window.scrollTo({ top: 0, behavior: "instant" });
        });

        // Wait for all visible images to finish loading
        await page.waitForFunction(() => {
          const imgs = Array.from(document.querySelectorAll("img"));
          return imgs.every((img) => {
            const rect = img.getBoundingClientRect();
            return rect.width === 0 || img.complete;
          });
        });
        await page.waitForTimeout(300);

        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth
        );
        expect(overflow).toBe(false);

        const textDashes = await page.evaluate(() => {
          const text = document.body.innerText ?? "";
          return text.match(/[\u2014\u2013]/g) ?? [];
        });
        expect(textDashes).toEqual([]);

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
          const heroMetrics = await page.evaluate(() => {
            const img = document.querySelector("[data-hero-wa] img") as HTMLImageElement | null;
            const h1 = document.querySelector("[data-hero-wa] h1");
            const skip = document.querySelector('a[href="#main-content"]');
            return {
              heroImgNaturalWidth: img?.naturalWidth ?? 0,
              heroImgHeight: img ? img.getBoundingClientRect().height : 0,
              h1Text: h1?.textContent ?? "",
              hasSkipLink: Boolean(skip),
            };
          });
          expect(heroMetrics.heroImgNaturalWidth).toBeGreaterThan(0);
          expect(heroMetrics.heroImgHeight).toBeGreaterThanOrEqual(300);
          expect(heroMetrics.h1Text).toContain("pace with");
          expect(heroMetrics.hasSkipLink).toBe(true);
        }

        const qaDir = path.join(process.cwd(), "test-results", "qa");
        fs.mkdirSync(qaDir, { recursive: true });
        await page.screenshot({
          path: path.join(qaDir, `${route.slug}-${vp.name}.png`),
          fullPage: true,
        });

        expect(failedRequests).toEqual([]);
        expect(consoleErrors).toEqual([]);
        expect(pageErrors).toEqual([]);
      });
    }
  }
});

test.describe("Interactive user journeys", () => {
  test("direct WhatsApp links across home, header, footer, and sticky mobile CTA use 6283142749328", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "load" });

    const waLinks = page.locator('a[href*="wa.me/"]');
    const count = await waLinks.count();
    expect(count).toBeGreaterThanOrEqual(4);
    for (let i = 0; i < count; i++) {
      const href = await waLinks.nth(i).getAttribute("href");
      expect(href).toBeTruthy();
      expect(href).toMatch(/^https:\/\/wa\.me\/6283142749328\?text=.+/);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(200);
    // Sticky mobile WA stays hidden above Hero fold, appears after scrolling past Hero
    await expect(page.locator("[data-sticky-wa]")).toBeHidden();
    await page.evaluate(() => window.scrollTo({ top: 1400, behavior: "instant" }));
    await page.waitForTimeout(300);
    await expect(page.locator("[data-sticky-wa]")).toBeVisible();
    const stickyHref = await page
      .locator("[data-sticky-wa] a")
      .getAttribute("href");
    expect(stickyHref).toMatch(/^https:\/\/wa\.me\/6283142749328\?text=.+/);
  });

  test("island showcase and fleet capacity tabs switch interactively on home", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "load" });

    await page.getByRole("button", { name: "Next Bali scene" }).click();
    await expect(page.getByText("02 / 06")).toBeVisible();

    await page.getByRole("tab", { name: "Airport Runs" }).click();
    await expect(
      page.getByText(/Ideal for up to 4 guests plus suitcases/i)
    ).toBeVisible();
  });

  test("tours filter and two-step inquiry modal privacy, focus, WA open & copy flow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/tours/", { waitUntil: "load" });

    await page.evaluate(() => {
      (window as unknown as { __waOpened: string[] }).__waOpened = [];
      window.open = ((url?: string | URL) => {
        (window as unknown as { __waOpened: string[] }).__waOpened.push(
          String(url ?? "")
        );
        return {} as Window;
      }) as typeof window.open;
    });

    await page.getByRole("button", { name: "East Bali", exact: true }).click();
    await expect(
      page.getByRole("heading", { name: /East Bali Gates/i })
    ).toBeVisible();

    await page
      .getByRole("button", { name: "Ask Wayan for a Quote" })
      .first()
      .click();

    await page.getByRole("button", { name: "Next: Your Details" }).click();
    await expect(page.locator("#tour-date")).toBeFocused();

    await page.locator("#tour-date").fill("2099-07-15");
    await page.locator("#tour-pickup").fill("Alila Ubud");
    await page.getByRole("button", { name: "Next: Your Details" }).click();

    await page.locator("#guest-name").fill("Sarah Miller");
    await page.getByRole("button", { name: "Send on WhatsApp" }).click();
    await expect(
      page.getByText("Please add your WhatsApp number or email")
    ).toBeVisible();
    await expect(page.locator("#guest-phone")).toBeFocused();

    await page.locator("#guest-email").fill("sarah.secret@example.com");
    await page.locator("#guest-phone").fill("+61 412 345 678");

    const preview = page.locator("pre");
    await expect(preview).toContainText("Hi Wayan! 👋 My name is Sarah Miller.");
    await expect(preview).not.toContainText("sarah.secret@example.com");
    await expect(preview).not.toContainText("+61 412 345 678");

    await page.getByRole("button", { name: "Send on WhatsApp" }).click();
    const openedUrls = await page.evaluate(
      () => (window as unknown as { __waOpened: string[] }).__waOpened
    );
    expect(openedUrls.length).toBe(1);
    expect(openedUrls[0]).toMatch(/^https:\/\/wa\.me\/6283142749328\?text=/);
    const decoded = new URL(openedUrls[0]).searchParams.get("text") ?? "";
    expect(decoded).toContain("Sarah Miller");
    expect(decoded).toContain("Alila Ubud");

    await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.getByRole("button", { name: "Copy Message" }).click();
    await expect(
      page.getByText(/Copied to Clipboard/i)
    ).toBeVisible();
  });

  test("custom tour route zone indicator and single/multi-day WA flow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/custom-tour/", { waitUntil: "load" });

    await page.evaluate(() => {
      (window as unknown as { __waOpened: string[] }).__waOpened = [];
      window.open = ((url?: string | URL) => {
        (window as unknown as { __waOpened: string[] }).__waOpened.push(
          String(url ?? "")
        );
        return {} as Window;
      }) as typeof window.open;
    });

    await page
      .getByRole("button", { name: /Pura Lempuyang \(Gates of Heaven\)/i })
      .click();
    await page
      .getByRole("button", { name: /Pura Luhur Uluwatu/i })
      .click();

    const indicator = page.locator("[data-route-level='spread']");
    await expect(indicator).toBeVisible();
    await expect(indicator).toContainText("Covers multiple regions");

    const preview = page.locator("pre");
    await expect(preview).toContainText("Pura Lempuyang (Gates of Heaven)");
    await expect(preview).toContainText("Pura Luhur Uluwatu");

    await page.getByRole("button", { name: /Multi-Day/i }).click();
    await expect(preview).toContainText("2 Consecutive Days");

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
    const decoded = new URL(openedUrls[0]).searchParams.get("text") ?? "";
    expect(decoded).toContain("2 Consecutive Days");
    expect(decoded).toContain("Pura Lempuyang (Gates of Heaven)");
  });

  test("airport capacity advisor, no sticky mobile WA overlap on form, and WA submit flow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/airport-transfer/", { waitUntil: "load" });
    await page.waitForTimeout(300);

    await page.evaluate(() => {
      (window as unknown as { __waOpened: string[] }).__waOpened = [];
      window.open = ((url?: string | URL) => {
        (window as unknown as { __waOpened: string[] }).__waOpened.push(
          String(url ?? "")
        );
        return {} as Window;
      }) as typeof window.open;
    });

    await expect(page.locator("[data-sticky-wa]")).toBeHidden();

    const incPax = page.getByRole("button", { name: "Increase Passengers" });
    await incPax.click();
    await incPax.click();

    const incLuggage = page.getByRole("button", {
      name: "Increase Suitcases / Large Bags",
    });
    await incLuggage.click();
    await incLuggage.click();

    await expect(
      page.locator("[data-capacity-advisory='caution']")
    ).toBeVisible();

    await page.locator("[data-submit-zone]").first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await expect(page.locator("[data-sticky-wa]")).toBeHidden();

    await page.locator("#airport-date").fill("2099-09-01");
    await page.locator("#airport-hotel").fill("Canggu");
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

  test("contact page renders FAQ accordion, map, hides empty socials, and validates form", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/contact/", { waitUntil: "load" });

    await page.evaluate(() => {
      (window as unknown as { __waOpened: string[] }).__waOpened = [];
      window.open = ((url?: string | URL) => {
        (window as unknown as { __waOpened: string[] }).__waOpened.push(
          String(url ?? "")
        );
        return {} as Window;
      }) as typeof window.open;
    });

    await expect(page.locator("iframe[title='Map of Ubud, Bali']")).toBeVisible();
    await expect(
      page.getByRole("link", { name: "TripAdvisor" })
    ).toHaveCount(0);

    await page
      .getByRole("button", {
        name: /How and when do I pay for my tour or airport transfer/i,
      })
      .click();
    await expect(
      page.getByText(/Indonesian Rupiah \/ IDR or major foreign currency/i)
    ).toBeVisible();

    await page
      .locator("#contact-message")
      .fill("We arrive in Ubud on Friday and would love a custom tour quote.");
    await page.getByRole("button", { name: "Next: Your Details" }).click();
    await expect(page.locator("#guest-name")).toBeVisible();

    await page.locator("#guest-name").fill("Claire");
    await page.locator("#guest-email").fill("claire@example.com");
    await page.getByRole("button", { name: "Send on WhatsApp" }).click();

    const openedUrls = await page.evaluate(
      () => (window as unknown as { __waOpened: string[] }).__waOpened
    );
    expect(openedUrls.length).toBe(1);
    expect(openedUrls[0]).toMatch(/^https:\/\/wa\.me\/6283142749328\?text=/);
  });

  test("mobile custom tour quick preset, Preview WA sheet, and custom 404 work cleanly", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/custom-tour/", { waitUntil: "load" });
    await page.waitForTimeout(250);

    await expect(page.locator("[data-sticky-wa]")).toBeHidden();
    await page.getByRole("button", { name: /Ubud Classics/i }).click();

    const mobileBar = page.locator("[data-custom-mobile-bar]");
    await expect(mobileBar).toBeVisible();
    await expect(mobileBar).toContainText("3 stops");

    await mobileBar.getByRole("button", { name: /Preview WA/i }).click();
    const previewDialog = page.getByRole("dialog", {
      name: "WhatsApp message preview",
    });
    await expect(previewDialog).toBeVisible();
    await expect(previewDialog).toContainText("Your WhatsApp itinerary draft");
    await expect(previewDialog.locator("pre")).toContainText("Tegenungan Waterfall");

    await page.goto("/non-existent-bali-road/", { waitUntil: "load" });
    await expect(page.getByText("404 / Off the Map")).toBeVisible();
    await expect(
      page.locator('#main-content a[href^="https://wa.me/6283142749328?text="]')
    ).toBeVisible();
  });

  test("desktop tour dossier drawer gallery, keyboard nav, WA link, and Escape focus restore", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "load" });

    const viewBtns = page.getByRole("button", { name: "View Route & Photos" });
    const triggerBtn = viewBtns.nth(1);
    await triggerBtn.click();

    const drawer = page.locator("[data-tour-dossier]");
    await expect(drawer).toBeVisible();
    await expect(drawer.locator("#dossier-title")).toContainText(
      "East Bali Gates & Royal Water Palaces"
    );

    const counter = drawer.locator("[data-gallery-counter]");
    await expect(counter).toHaveText("01 / 03");

    await drawer.getByRole("button", { name: "Next tour photo" }).click();
    await expect(counter).toHaveText("02 / 03");

    const thumbs = drawer.locator('[role="tablist"] [role="tab"]');
    await thumbs.nth(2).click();
    await expect(counter).toHaveText("03 / 03");

    await page.keyboard.press("ArrowLeft");
    await expect(counter).toHaveText("02 / 03");

    await expect(drawer).toContainText("Route itinerary stops");
    await expect(drawer).toContainText("Practical travel notes");

    const waHref = await drawer
      .getByRole("link", { name: "Ask Wayan on WhatsApp" })
      .getAttribute("href");
    expect(waHref).toMatch(/^https:\/\/wa\.me\/6283142749328\?text=.+/);
    const decoded = new URL(waHref!).searchParams.get("text") ?? "";
    expect(decoded).toContain("East Bali Gates & Royal Water Palaces");

    await page.waitForTimeout(250);
    await page.screenshot({
      path: path.join(process.cwd(), "test-results", "qa", "dossier-desktop.png"),
      fullPage: false,
    });

    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
    await expect(triggerBtn).toBeFocused();
  });

  test("mobile tour dossier full-screen sheet, swipe gesture, and Custom Tour Builder handoff", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/tours/", { waitUntil: "load" });

    const uluwatuTrigger = page.getByRole("button", {
      name: /Open full details for Uluwatu Cliffs/i,
    });
    await uluwatuTrigger.scrollIntoViewIfNeeded();
    await uluwatuTrigger.click();

    const drawer = page.locator("[data-tour-dossier]");
    await expect(drawer).toBeVisible();

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth
    );
    expect(overflow).toBe(false);

    const counter = drawer.locator("[data-gallery-counter]");
    await expect(counter).toHaveText("01 / 03");

    const stage = drawer.locator("[data-dossier-gallery] > div").first();
    await stage.evaluate((el) => {
      const start = new Touch({
        identifier: 1,
        target: el,
        clientX: 300,
        clientY: 220,
      });
      const end = new Touch({
        identifier: 1,
        target: el,
        clientX: 120,
        clientY: 224,
      });
      el.dispatchEvent(
        new TouchEvent("touchstart", {
          bubbles: true,
          cancelable: true,
          changedTouches: [start],
        })
      );
      el.dispatchEvent(
        new TouchEvent("touchend", {
          bubbles: true,
          cancelable: true,
          changedTouches: [end],
        })
      );
    });
    await expect(counter).toHaveText("02 / 03");

    await page.waitForTimeout(250);
    await page.screenshot({
      path: path.join(process.cwd(), "test-results", "qa", "dossier-mobile.png"),
      fullPage: false,
    });

    await drawer.getByRole("link", { name: "Customize This Route" }).click();
    await page.waitForURL(
      /\/custom-tour\/\?fromTour=uluwatu-cliffs-beaches-and-kecak-sunset/
    );
    await expect(
      page.getByText(/Loaded stops from/i)
    ).toBeVisible();
    await expect(page.locator("[data-custom-mobile-bar]")).toContainText(
      "4 stops selected"
    );
  });

  test("custom tour interactive region map, stop reordering, and multi-day itinerary grouping", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/custom-tour/", { waitUntil: "load" });

    const regionMap = page.locator("[data-bali-region-map]");
    await expect(regionMap).toBeVisible();
    await expect(regionMap).toContainText("Ubud (2)");

    const desktopPanel = page.locator("[data-selected-stops-panel]:visible");
    await expect(desktopPanel).toBeVisible();

    await desktopPanel
      .getByRole("button", { name: "Move Tegallalang Rice Terrace down" })
      .click();

    const previewTextBeforeMulti = await page.locator("pre").textContent();
    expect(previewTextBeforeMulti).toBeTruthy();
    const tirtaIdx = previewTextBeforeMulti!.indexOf("Pura Tirta Empul");
    const tegalIdx = previewTextBeforeMulti!.indexOf("Tegallalang Rice Terrace");
    expect(tirtaIdx).toBeGreaterThan(-1);
    expect(tegalIdx).toBeGreaterThan(tirtaIdx);

    await page
      .getByRole("button", { name: /Pura Lempuyang \(Gates of Heaven\)/i })
      .click();

    await page.getByRole("button", { name: /Multi-Day/i }).click();
    await expect(desktopPanel).toContainText("Day 1");
    await expect(desktopPanel).toContainText("Day 2");

    const preview = page.locator("pre");
    await expect(preview).toContainText("Itinerary Plan:");
    await expect(preview).toContainText("Day 1:");
    await expect(preview).toContainText("Day 2:");

    await desktopPanel
      .getByRole("combobox", { name: "Day for Tegallalang Rice Terrace" })
      .selectOption("2");
    const multiTextAfterChange = await preview.textContent();
    const day2Section = multiTextAfterChange!.split("Day 2:")[1] ?? "";
    expect(day2Section).toContain("Tegallalang Rice Terrace");

    await page.screenshot({
      path: path.join(
        process.cwd(),
        "test-results",
        "qa",
        "custom-tour-phase5-desktop.png"
      ),
      fullPage: true,
    });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/custom-tour/", { waitUntil: "load" });
    await page.waitForTimeout(250);

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth
    );
    expect(overflow).toBe(false);
    await expect(page.locator("[data-bali-region-map]")).toBeVisible();

    await page.screenshot({
      path: path.join(
        process.cwd(),
        "test-results",
        "qa",
        "custom-tour-phase5-mobile.png"
      ),
      fullPage: true,
    });
  });

  test("tablet layout, URL-synced tour filters, and inner hero sticky WA hiding work cleanly", async ({
    page,
  }) => {
    for (const target of [
      { slug: "home", path: "/" },
      { slug: "tours", path: "/tours/" },
      { slug: "custom-tour", path: "/custom-tour/" },
    ]) {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      page.removeAllListeners("console");
      page.removeAllListeners("pageerror");
      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("pageerror", (err) => pageErrors.push(err.message));

      await page.setViewportSize({ width: 768, height: 1024 });
      await page.goto(target.path, { waitUntil: "load" });
      await page.waitForTimeout(250);

      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth
      );
      expect(overflow).toBe(false);
      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);

      if (target.slug === "home" || target.slug === "custom-tour") {
        await page.screenshot({
          path: path.join(
            process.cwd(),
            "test-results",
            "qa",
            `${target.slug}-tablet.png`
          ),
          fullPage: false,
        });
      }
    }

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/tours/?region=east&duration=full", { waitUntil: "load" });
    await expect(page.getByText("Showing 2 of 7 tours")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /East Bali Gates/i })
    ).toBeVisible();

    await page.getByRole("button", { name: "All Regions", exact: true }).click();
    await expect(page.getByText("Showing 6 of 7 tours")).toBeVisible();
    await page.getByRole("button", { name: "Any Duration", exact: true }).click();
    await expect(page.getByText("Showing 7 of 7 tours")).toBeVisible();

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/about/", { waitUntil: "load" });
    await page.waitForTimeout(250);
    await expect(page.locator("[data-sticky-wa]")).toBeHidden();
  });
});
