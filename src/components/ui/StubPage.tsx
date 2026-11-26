import { PageShell } from "@/components/layout/PageShell";
import styles from "./StubPage.module.css";

export function StubPage({
  title,
  lede,
  label = "Coming next",
}: {
  title: string;
  lede: string;
  label?: string;
}) {
  return (
    <main>
      <PageShell>
        <div className={styles.wrap}>
          <p className={styles.label}>{label}</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.lede}>{lede}</p>
        </div>
      </PageShell>
    </main>
  );
}
