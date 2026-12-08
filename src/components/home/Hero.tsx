import Image from "next/image";
import { Button } from "@/components/ui/Button";
import styles from "./Hero.module.css";

export function Hero({
  brand,
  lines,
  lede,
  imageSrc,
  imageAlt,
  photoCredit,
  appCta,
  appHref,
  bookCta,
  bookHref,
}: {
  brand: string;
  lines: string[];
  lede: string;
  imageSrc: string;
  imageAlt: string;
  photoCredit: string;
  appCta: string;
  appHref: string;
  bookCta: string;
  bookHref: string;
}) {
  return (
    <section
      className={styles.hero}
      aria-label={`${brand}. ${lines.join(" ")}. ${lede}. ${imageAlt}`}
    >
      <div className={styles.media} aria-hidden="true">
        <Image
          className={styles.photo}
          src={imageSrc}
          alt=""
          fill
          priority
          sizes="100vw"
        />
      </div>
      <div className={styles.shade} />
      <div className={styles.content}>
        <div className={styles.main}>
          <div className={styles.intro}>
            <p className={styles.brand}>{brand}</p>
            <h1 className={styles.stack}>
              {lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p className={styles.lede}>{lede}</p>
          </div>
          <div className={styles.ctaBlock}>
            <div className={styles.rule} />
            <div className={styles.actions}>
              <Button href={bookHref}>{bookCta}</Button>
              <Button href={appHref} external variant="light">
                {appCta}
              </Button>
            </div>
          </div>
        </div>
        <p className={styles.credit}>{photoCredit}</p>
      </div>
    </section>
  );
}
