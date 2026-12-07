import styles from "./Section.module.css";

type Tone = "paper" | "mist" | "olive";

export function Section({
  children,
  tone = "paper",
  id,
  className,
  wide = false,
}: {
  children: React.ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
  wide?: boolean;
}) {
  return (
    <section
      className={[styles.section, styles[tone], className].filter(Boolean).join(" ")}
      id={id}
    >
      <div className={wide ? styles.wide : styles.inner}>{children}</div>
    </section>
  );
}
