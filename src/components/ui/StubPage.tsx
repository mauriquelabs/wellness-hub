import { PageShell } from "@/components/layout/PageShell";
import styles from "./StubPage.module.css";

export function StubPage({ title, lede }: { title: string; lede: string }) {
  return (
    <main>
      <PageShell>
        <div className={styles.wrap}>
          <p className={styles.label}>Coming next</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.lede}>{lede}</p>
        </div>
      </PageShell>
    </main>
  );
}
