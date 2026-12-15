import { getSavedConsent } from "@/lib/consent";

const KEY = "djdomza-attribution";
const CLICK_IDS = ["gclid", "gbraid", "wbraid"] as const;
const PARAMS = [
  ...CLICK_IDS,
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

/**
 * Parameters read from the URL during this page view. Kept in memory only, so nothing is
 * written to the browser before the visitor allows advertising storage.
 */
let pending: Record<string, string> | null = null;

function adsAllowed() {
  return getSavedConsent()?.ad_storage === "granted";
}

function readStored(): Record<string, string> {
  try {
    const parsed: unknown = JSON.parse(sessionStorage.getItem(KEY) || "{}");
    if (!parsed || typeof parsed !== "object") return {};
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === "string") out[k] = v;
    }
    return out;
  } catch {
    return {};
  }
}

/**
 * Persists the captured parameters only with advertising consent; without it (or after the
 * consent is withdrawn) removes anything stored earlier. Call after every consent change.
 */
export function syncAttributionWithConsent() {
  if (typeof window === "undefined") return;
  try {
    if (!adsAllowed()) {
      sessionStorage.removeItem(KEY);
    } else if (pending) {
      sessionStorage.setItem(KEY, JSON.stringify(pending));
    }
  } catch {
    // Storage blocked – the in-memory copy still serves this page view.
  }
}

/**
 * Reads ad click id / UTM parameters from the current URL so they can be sent along with the
 * contact form. Never overwrites earlier data with an empty set.
 */
export function captureAttribution() {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    const found: Record<string, string> = {};
    PARAMS.forEach((p) => {
      const v = url.searchParams.get(p);
      if (v) found[p] = v.slice(0, 200);
    });
    if (Object.keys(found).length) {
      found.landing_page = url.pathname;
      found.captured_at = new Date().toISOString();
      pending = found;
    }
  } catch {
    // Malformed URL – attribution is simply skipped.
  }
  syncAttributionWithConsent();
}

/**
 * Data sent with the contact form. Without advertising consent the click ids (gclid, gbraid,
 * wbraid) are left out; only `ad_click: "1"` records that the visit came from an ad.
 */
export function getAttribution(): Record<string, string> {
  const data = { ...readStored(), ...(pending ?? {}) };
  if (adsAllowed()) return data;

  const hadClickId = CLICK_IDS.some((id) => id in data);
  CLICK_IDS.forEach((id) => delete data[id]);
  if (hadClickId) data.ad_click = "1";
  return data;
}
