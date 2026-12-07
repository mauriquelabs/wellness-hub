import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CoverImage } from "@/components/ui/CoverImage";
import type { HomeEvent } from "@/content/home";
import styles from "./EventFeatures.module.css";

export function EventFeatures({ events }: { events: readonly HomeEvent[] }) {
  return (
    <div className={styles.features}>
      {events.map((event, index) => {
        const photoRight = Boolean(event.image) && index % 2 === 1;
        return (
          <article
            className={
              event.image
                ? photoRight
                  ? `${styles.feature} ${styles.reverse}`
                  : styles.feature
                : styles.featurePlain
            }
            key={event.href + event.title}
          >
            {event.image ? (
              <div className={styles.featurePhoto}>
                <CoverImage
                  src={event.image.src}
                  alt={event.image.alt}
                  className={styles.featureImage}
                  sizes="(max-width: 720px) 100vw, 35rem"
                  priority={index === 0}
                />
              </div>
            ) : null}
            <div className={styles.featureCopy}>
              {event.badge ? <p className={styles.featureBadge}>{event.badge}</p> : null}
              <h3 className={styles.featureTitle}>
                <Link href={event.href}>{event.title}</Link>
              </h3>
              <p className={styles.featureMeta}>
                {event.date} | {event.place}
              </p>
              <Button href={event.href}>{event.action}</Button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
