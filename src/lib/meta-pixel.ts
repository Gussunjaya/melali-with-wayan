import type { ConversionCategory, UtmKey } from "@/data/types";

const UTM_STORAGE_KEY = "mww_utm_attribution";
const UTM_KEYS: readonly UtmKey[] = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
];

type FbqFunction = (
  command: string,
  eventName: string,
  params?: Record<string, unknown>
) => void;

function getFbq(): FbqFunction | null {
  if (typeof window === "undefined") return null;
  const candidate = (window as unknown as { fbq?: unknown }).fbq;
  return typeof candidate === "function" ? (candidate as FbqFunction) : null;
}

export function getPixelId(): string | null {
  const id = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
  return id && id.length > 0 ? id : null;
}

export function captureUtm(
  search: string,
  storage: Storage | undefined = typeof window !== "undefined"
    ? window.sessionStorage
    : undefined
): void {
  if (!storage || !search) return;
  const params = new URLSearchParams(search);
  const incoming: Partial<Record<UtmKey, string>> = {};
  let hasAny = false;
  for (const key of UTM_KEYS) {
    const val = params.get(key)?.trim();
    if (val) {
      incoming[key] = val;
      hasAny = true;
    }
  }
  if (!hasAny) return;
  const existing = getStoredUtm(storage);
  try {
    storage.setItem(
      UTM_STORAGE_KEY,
      JSON.stringify({ ...existing, ...incoming })
    );
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export function getStoredUtm(
  storage: Storage | undefined = typeof window !== "undefined"
    ? window.sessionStorage
    : undefined
): Partial<Record<UtmKey, string>> {
  if (!storage) return {};
  try {
    const raw = storage.getItem(UTM_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: Partial<Record<UtmKey, string>> = {};
    for (const key of UTM_KEYS) {
      if (typeof parsed[key] === "string" && parsed[key].length > 0) {
        clean[key] = parsed[key];
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function trackPageView(): void {
  if (!getPixelId()) return;
  const fbq = getFbq();
  if (!fbq) return;
  fbq("track", "PageView");
}

export function trackViewContent(
  contentName: string,
  category: ConversionCategory
): void {
  if (!getPixelId()) return;
  const fbq = getFbq();
  if (!fbq) return;
  fbq("track", "ViewContent", {
    content_name: contentName,
    content_category: category,
    ...getStoredUtm(),
  });
}

export function trackConversion(params: {
  contentName: string;
  category: ConversionCategory;
  method: "whatsapp" | "copy";
}): void {
  if (!getPixelId()) return;
  const fbq = getFbq();
  if (!fbq) return;
  const payload = {
    content_name: params.contentName,
    content_category: params.category,
    method: params.method,
    ...getStoredUtm(),
  };
  fbq("track", "Contact", payload);
  fbq("track", "Lead", payload);
}
