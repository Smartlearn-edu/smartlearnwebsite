function parseEnvFlag(value: string | undefined, defaultValue: boolean): boolean {
  if (value === undefined || value === "") return defaultValue;
  const normalized = value.trim().toLowerCase();
  if (normalized === "true" || normalized === "1" || normalized === "yes") return true;
  if (normalized === "false" || normalized === "0" || normalized === "no") return false;
  return defaultValue;
}

export const PAYMENT_PROVIDERS = {
  kofi: parseEnvFlag(import.meta.env.VITE_ENABLE_KOFI, true),
  freemius: parseEnvFlag(import.meta.env.VITE_ENABLE_FREEMIUS, false),
} as const;

export function isValidKofiUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === "https:" &&
      (parsed.hostname === "ko-fi.com" || parsed.hostname === "www.ko-fi.com") &&
      parsed.pathname.length > 1
    );
  } catch {
    return false;
  }
}
