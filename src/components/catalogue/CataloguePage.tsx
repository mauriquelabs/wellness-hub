import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import styles from "./CataloguePage.module.css";

export function CataloguePage({
  title,
  lede,
  children,
}: {
  title: string;
  lede: string;
  children: React.ReactNode;
}) {
  return (
    <main>
      <PageShell>
        <div className={styles.wrap}>
          <header className={styles.header}>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.lede}>{lede}</p>
          </header>
          {children}
        </div>
      </PageShell>
    </main>
  );
}

export function CatalogueEmpty({ children }: { children: React.ReactNode }) {
  return <p className={styles.empty}>{children}</p>;
}

export function CatalogueMore({ href }: { href: string }) {
  return (
    <p className={styles.more}>
      <Link href={href}>More</Link>
    </p>
  );
}
