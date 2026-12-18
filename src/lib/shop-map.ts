import type { Settings } from "./types";

function googleMap(value?: string) {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" || url.username || url.password || url.port ||
      !["www.google.com", "maps.google.com"].includes(url.hostname) ||
      !/^\/maps(?:\/|$)/.test(url.pathname)
    ) return null;
    return url;
  } catch {
    return null;
  }
}

export function shopMapEmbed(settings: Pick<Settings, "showShopDetails" | "mapEmbedUrl" | "address" | "mapUrl">) {
  if (!settings.showShopDetails) return null;
  if (settings.mapEmbedUrl?.trim()) {
    const embed = googleMap(settings.mapEmbedUrl);
    if (!embed) return null;
    return /^\/maps\/embed(?:\/|$)/.test(embed.pathname) || embed.searchParams.get("output") === "embed"
      ? embed.href
      : null;
  }
  // The Google place link has separate viewport and shop coordinates. Use the
  // confirmed shop pin only while that exact place remains in the shop settings.
  const place = googleMap(settings.mapUrl);
  if (!settings.address?.trim() || !place?.pathname.includes("!3d25.5814037!4d85.0741729!")) return null;
  return "https://maps.google.com/maps?q=25.5814037,85.0741729&z=17&output=embed";
}
