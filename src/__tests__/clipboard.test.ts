// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { copyText } from "@/lib/clipboard";

describe("clipboard helper", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("copies using navigator.clipboard when available", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    const ok = await copyText("Hi Wayan!");
    expect(ok).toBe(true);
    expect(writeText).toHaveBeenCalledWith("Hi Wayan!");
  });

  it("falls back to execCommand when clipboard API is unavailable", async () => {
    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    });
    const execMock = vi.fn().mockReturnValue(true);
    Object.defineProperty(document, "execCommand", {
      value: execMock,
      configurable: true,
    });

    const ok = await copyText("Fallback text");
    expect(ok).toBe(true);
    expect(execMock).toHaveBeenCalledWith("copy");
  });
});
