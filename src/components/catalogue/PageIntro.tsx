import styles from "./PageIntro.module.css";

export function PageIntro({
  title,
  lede,
  label,
}: {
  title: string;
  lede: string;
  label?: string;
}) {
  return (
    <header className={styles.wrap}>
      {label ? <p className={styles.label}>{label}</p> : null}
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.lede}>{lede}</p>
    </header>
  );
}
