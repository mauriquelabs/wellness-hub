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
  title: magazine.title,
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
            <p className={styles.kicker}>{magazine.title}</p>
            <h1 className={styles.title}>{current.title}</h1>
            <p className={styles.lede}>{current.lede}</p>
          </header>
          <FlipbookEmbed issue={current} />
          <IssueArchive issues={past} />
        </div>
      </PageShell>
    </main>
  );
}
