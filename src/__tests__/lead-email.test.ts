// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildLeadEmailPayload, sendLeadEmail } from "@/lib/lead-email";

describe("Web3Forms lead email relay", () => {
  beforeEach(() => {
    delete process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("builds payload omitting email/replyto when not provided", () => {
    const payload = buildLeadEmailPayload(
      {
        category: "fixed_tour",
        subject: "Ubud Rice Terraces & Sacred Springs",
        contact: { name: "Sarah", phone: "+61 412 345 678", email: "" },
        message: "Hi Wayan! My name is Sarah.",
        page: "/tours/",
        utm: { utm_source: "meta" },
      },
      "test-key-123"
    );

    expect(payload.access_key).toBe("test-key-123");
    expect(payload.name).toBe("Sarah");
    expect(payload.phone).toBe("+61 412 345 678");
    expect(payload.whatsapp_message).toBe("Hi Wayan! My name is Sarah.");
    expect(payload.utm_source).toBe("meta");
    expect(payload.email).toBeUndefined();
    expect(payload.replyto).toBeUndefined();
  });

  it("no-ops when access key is unset", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    sendLeadEmail({
      category: "airport_transfer",
      subject: "Airport Pickup",
      contact: { name: "Dan", phone: "+44 7700 900077", email: "dan@uk.co" },
      message: "Hi Wayan!",
      page: "/airport-transfer/",
      utm: {},
    });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("sends POST with keepalive and swallows network failures", async () => {
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY = "abc-key";
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockRejectedValue(new Error("Network offline"));

    expect(() =>
      sendLeadEmail({
        category: "custom_tour",
        subject: "Custom Bali Tour",
        contact: { name: "Dan", phone: "", email: "dan@example.com" },
        message: "Hi Wayan!",
        page: "/custom-tour/",
        utm: {},
      })
    ).not.toThrow();

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe("https://api.web3forms.com/submit");
    expect(init?.method).toBe("POST");
    expect(init?.keepalive).toBe(true);
  });
});
