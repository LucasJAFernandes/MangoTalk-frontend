const TRUSTED_GIF_HOSTS = new Set(["giphy.com", "media.giphy.com", "i.giphy.com"]);

export function getSafeGifUrl(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 2048) return null;

  try {
    const url = new URL(value);
    const isTrustedHost =
      TRUSTED_GIF_HOSTS.has(url.hostname) || url.hostname.endsWith(".giphy.com");

    if (url.protocol !== "https:" || !isTrustedHost) return null;
    return url.toString();
  } catch {
    return null;
  }
}