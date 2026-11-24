import { PageIntro } from "./PageIntro";
import { PageShell } from "@/components/layout/PageShell";
import styles from "./catalogue.module.css";

export function CatalogueLoading({ title, lede }: { title: string; lede: string }) {
  return (
    <main>
      <PageShell>
        <PageIntro title={title} lede={lede} />
        <p className={styles.status}>Loading…</p>
      </PageShell>
    </main>
  );
}
