import { Button } from "@/components/ui/Button";
import styles from "./Hero.module.css";

export function Hero({
  lines,
  photoCredit,
  appCta,
  appHref,
  bookCta,
  bookHref,
}: {
  lines: string[];
  photoCredit: string;
  appCta: string;
  appHref: string;
  bookCta: string;
  bookHref: string;
}) {
  return (
    <section className={styles.hero} aria-label={lines.join(" ")}>
      <div className={styles.media} aria-hidden="true" />
      <div className={styles.shade} />
      <div className={styles.content}>
        <h1 className={styles.stack}>
          {lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <div>
          <div className={styles.rule} />
          <div className={styles.actions}>
            <Button href={bookHref}>{bookCta}</Button>
            <Button href={appHref} external variant="light">
              {appCta}
            </Button>
          </div>
          <p className={styles.credit}>{photoCredit}</p>
        </div>
      </div>
    </section>
  );
}
