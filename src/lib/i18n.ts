import { en } from "./translations/en";
import { th } from "./translations/th";

export type Lang = "en" | "th";

const dicts = { en, th };

/**
 * Lightweight translation helper.
 * Supports dot-notation keys, e.g. t("dashboard.partnerCenters").
 * Falls back to the key itself if a translation is missing.
 */
export function translate(lang: Lang, key: string): string {
  const dict = dicts[lang] ?? en;
  const value = key.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object" && part in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, dict);

  if (typeof value === "string") return value;

  // Fallback to English, then to the raw key.
  const enValue = key.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object" && part in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, en);

  return typeof enValue === "string" ? enValue : key;
}
