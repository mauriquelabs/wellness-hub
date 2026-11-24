import styles from "./CoverImage.module.css";

export function CoverImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    // Remote catalogue assets may be SVG; next/image is not used here.
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className ?? styles.image} src={src} alt={alt} />
  );
}
