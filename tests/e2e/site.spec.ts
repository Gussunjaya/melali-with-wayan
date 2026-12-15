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

    await page.getByRole("button", { name: "East Bali" }).click();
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
});
