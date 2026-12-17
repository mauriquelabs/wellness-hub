import type { Metadata } from "next";
import { FlipbookEmbed } from "@/components/magazine/FlipbookEmbed";
import { IssueArchive } from "@/components/magazine/IssueArchive";
import { PageShell } from "@/components/layout/PageShell";
import {
  getCurrentIssue,
  getPastIssues,
  magazine,
} from "@/content/magazine";
import styles from "./magazine.module.css";

export const metadata: Metadata = {
  title: magazine.brand,
  description: magazine.lede,
};

export default function MagazinePage() {
  const current = getCurrentIssue();
  const past = getPastIssues();

  return (
    <main>
      <PageShell>
        <div className={styles.wrap}>
          <header className={styles.header}>
            <p className={styles.kicker}>{magazine.brand}</p>
            <h1 className={styles.title}>{magazine.title}</h1>
            <p className={styles.lede}>{magazine.lede}</p>
          </header>

          <section className={styles.featured} aria-labelledby="featured-issue">
            <header className={styles.issueHead}>
              <h2 id="featured-issue" className={styles.issueTitle}>
                {current.title}
              </h2>
              <p className={styles.issueSeason}>{current.season}</p>
              <p className={styles.issueLede}>{current.lede}</p>
            </header>
            <FlipbookEmbed issue={current} />
          </section>

          <IssueArchive issues={past} />
        </div>
      </PageShell>
    </main>
  );
}
