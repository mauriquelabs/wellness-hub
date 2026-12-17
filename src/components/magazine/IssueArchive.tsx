import Link from "next/link";
import type { MagazineIssue } from "@/content/magazine";
import { magazine } from "@/content/magazine";
import styles from "./IssueArchive.module.css";

export function IssueArchive({
  issues,
  id = "archive",
}: {
  issues: readonly MagazineIssue[];
  id?: string;
}) {
  if (issues.length === 0) return null;

  return (
    <section className={styles.archive} id={id} aria-labelledby={`${id}-title`}>
      <header className={styles.head}>
        <h2 id={`${id}-title`}>{magazine.archiveTitle}</h2>
        <p>{magazine.archiveLede}</p>
      </header>
      <ol className={styles.list}>
        {issues.map((issue) => (
          <li key={issue.slug}>
            <Link className={styles.item} href={`/magazine/issues/${issue.slug}`}>
              <span className={styles.number}>Issue {issue.number}</span>
              <span className={styles.meta}>{issue.season}</span>
              <span className={styles.action}>Read</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
