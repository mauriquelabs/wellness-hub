import styles from "./EventEditor.module.css";

export function EventStatus({ status }: { status: string }) {
  const className =
    status === "published"
      ? styles.statusPublished
      : status === "archived"
        ? styles.statusArchived
        : styles.statusDraft;

  return <span className={`${styles.status} ${className}`}>{status}</span>;
}
