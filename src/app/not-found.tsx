import { PageShell } from "@/components/layout/PageShell";
import styles from "@/components/ui/StubPage.module.css";

export default function NotFound() {
  return (
    <main>
      <PageShell>
        <div className={styles.wrap}>
          <p className={styles.label}>Not found</p>
          <h1 className={styles.title}>This page is not available</h1>
          <p className={styles.lede}>
            The page may be unpublished, or the link may be incorrect.
          </p>
        </div>
      </PageShell>
    </main>
  );
}
