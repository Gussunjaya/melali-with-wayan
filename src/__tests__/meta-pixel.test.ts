// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  captureUtm,
  getStoredUtm,
  trackConversion,
  trackPageView,
} from "@/lib/meta-pixel";

describe("Meta Pixel & UTM helpers", () => {
  beforeEach(() => {
    sessionStorage.clear();
    delete process.env.NEXT_PUBLIC_META_PIXEL_ID;
    delete (window as unknown as { fbq?: unknown }).fbq;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("safely no-ops when NEXT_PUBLIC_META_PIXEL_ID is unset", () => {
    const fbq = vi.fn();
    (window as unknown as { fbq?: typeof fbq }).fbq = fbq;
    trackPageView();
    trackConversion({
      contentName: "Ubud Tour",
      category: "fixed_tour",
      method: "whatsapp",
    });
    expect(fbq).not.toHaveBeenCalled();
  });

  it("fires Contact and Lead events with UTM context when configured", () => {
    process.env.NEXT_PUBLIC_META_PIXEL_ID = "999888777";
    const fbq = vi.fn();
    (window as unknown as { fbq?: typeof fbq }).fbq = fbq;

    captureUtm("?utm_source=meta&utm_campaign=ubud_ads&ignored=1");
    trackConversion({
      contentName: "Custom Bali Tour",
      category: "custom_tour",
      method: "whatsapp",
    });

    expect(fbq).toHaveBeenCalledWith(
      "track",
      "Contact",
      expect.objectContaining({
        content_name: "Custom Bali Tour",
        content_category: "custom_tour",
        method: "whatsapp",
        utm_source: "meta",
        utm_campaign: "ubud_ads",
      })
    );
    expect(fbq).toHaveBeenCalledWith(
      "track",
      "Lead",
      expect.objectContaining({
        content_name: "Custom Bali Tour",
        content_category: "custom_tour",
      })
    );
  });

  it("preserves previously captured UTMs when navigating to clean URLs", () => {
    captureUtm("?utm_source=instagram&utm_medium=paid");
    captureUtm("");
    expect(getStoredUtm()).toEqual({
      utm_source: "instagram",
      utm_medium: "paid",
    });
  });
});
