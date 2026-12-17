import type { MagazineIssue } from "@/content/magazine";
import { magazine } from "@/content/magazine";
import styles from "./FlipbookEmbed.module.css";

export function FlipbookEmbed({ issue }: { issue: MagazineIssue }) {
  if (!issue.embedSrc) {
    return (
      <div className={styles.pending} role="status">
        <p className={styles.pendingTitle}>{magazine.pendingTitle}</p>
        <p className={styles.pendingBody}>{magazine.pendingBody}</p>
        {issue.externalUrl ? (
          <a
            className={styles.external}
            href={issue.externalUrl}
            rel="noreferrer noopener"
            target="_blank"
          >
            {magazine.openExternal}
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <div className={styles.frame}>
      <iframe
        className={styles.iframe}
        src={issue.embedSrc}
        title={`${issue.title} — ${magazine.title}`}
        allowFullScreen
        allow="autoplay; clipboard-read; clipboard-write; fullscreen"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
      {issue.externalUrl ? (
        <p className={styles.fallback}>
          <a href={issue.externalUrl} rel="noreferrer noopener" target="_blank">
            {magazine.openExternal}
          </a>
        </p>
      ) : null}
    </div>
  );
}
