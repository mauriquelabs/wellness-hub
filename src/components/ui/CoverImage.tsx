import { fittedWixSrc } from "@/lib/media";
import styles from "./CoverImage.module.css";

const WIDTHS = [640, 960, 1280] as const;

export function CoverImage({
  src,
  alt,
  className,
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const fitted = WIDTHS.flatMap((width) => {
    const url = fittedWixSrc(src, width);
    return url ? [{ url, width }] : [];
  });
  const resolvedSrc = fitted.find((item) => item.width === 960)?.url ?? src;

  return (
    // Wix rasters are requested as fitted variants. SVGs and other hosts stay direct,
    // so next/image is not used.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className ?? styles.image}
      src={resolvedSrc}
      srcSet={
        fitted.length > 0
          ? fitted.map((item) => `${item.url} ${item.width}w`).join(", ")
          : undefined
      }
      sizes={fitted.length > 0 ? (sizes ?? "100vw") : undefined}
      alt={alt}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
