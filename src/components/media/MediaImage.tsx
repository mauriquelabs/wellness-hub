import type { MediaAsset } from "@/lib/api/types";

export function MediaImage({
  asset,
  className,
}: {
  asset: MediaAsset;
  className?: string;
}) {
  return (
    // Remote CMS assets may be SVG; next/image is not used for those URLs.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset.url}
      alt={asset.alt}
      width={asset.width ?? undefined}
      height={asset.height ?? undefined}
      className={className}
    />
  );
}
