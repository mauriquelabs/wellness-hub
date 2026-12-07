const WIX_HOST = "static.wixstatic.com";
const RASTER = /\.(jpe?g|png|webp|gif|avif)$/i;

export function fittedWixSrc(src: string, width: number): string | null {
  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return null;
  }

  if (url.protocol !== "https:" || url.hostname !== WIX_HOST) return null;
  const parts = url.pathname.split("/").filter(Boolean);
  if (parts[0] !== "media" || parts.length !== 2) return null;

  const file = parts[1];
  if (!file || !RASTER.test(file)) return null;

  const size = Math.max(1, Math.round(width));
  return `https://${WIX_HOST}/media/${file}/v1/fit/w_${size},h_${size},q_75,enc_auto/${file}`;
}
