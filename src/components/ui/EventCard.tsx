import Link from "next/link";
import styles from "./EventCard.module.css";

export function EventCard({
  title,
  date,
  place,
  action,
  href,
  badge,
}: {
  title: string;
  date: string;
  place: string;
  action: string;
  href: string;
  badge?: string;
}) {
  return (
    <article className={styles.card}>
      {badge ? <p className={styles.badge}>{badge}</p> : null}
      <p className={styles.date}>{date}</p>
      <h3 className={styles.title}>
        <Link href={href}>{title}</Link>
      </h3>
      <p className={styles.place}>{place}</p>
      <Link className={styles.action} href={href}>
        {action}
      </Link>
    </article>
  );
}
