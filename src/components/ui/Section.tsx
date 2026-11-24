import styles from "./Section.module.css";

type Tone = "paper" | "mist" | "olive";

export function Section({
  children,
  tone = "paper",
  id,
}: {
  children: React.ReactNode;
  tone?: Tone;
  id?: string;
}) {
  return (
    <section className={`${styles.section} ${styles[tone]}`} id={id}>
      <div className={styles.inner}>{children}</div>
    </section>
  );
}
