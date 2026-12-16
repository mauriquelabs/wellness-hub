import Image from "next/image";
import { Button } from "@/components/ui/Button";
import styles from "./Hero.module.css";

export function Hero({
  lines,
  lede,
  imageSrc,
  imageAlt,
  photoCredit,
  primaryCta,
  primaryHref,
  secondaryCta,
  secondaryHref,
  secondaryExternal = false,
}: {
  lines: string[];
  lede: string;
  imageSrc: string;
  imageAlt: string;
  photoCredit: string;
  primaryCta: string;
  primaryHref: string;
  secondaryCta?: string;
  secondaryHref?: string;
  secondaryExternal?: boolean;
}) {
  return (
    <section className={styles.hero} aria-label={imageAlt}>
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
        <div className={styles.intro}>
          <h1 className={styles.stack}>
            {lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className={styles.lede}>{lede}</p>
        </div>
        <div className={styles.footer}>
          <div className={styles.rule} />
          <div className={styles.actions}>
            <Button href={primaryHref}>{primaryCta}</Button>
            {secondaryCta && secondaryHref ? (
              <Button
                href={secondaryHref}
                external={secondaryExternal}
                variant="light"
              >
                {secondaryCta}
              </Button>
            ) : null}
          </div>
          <p className={styles.credit}>{photoCredit}</p>
        </div>
      </div>
    </section>
  );
}
