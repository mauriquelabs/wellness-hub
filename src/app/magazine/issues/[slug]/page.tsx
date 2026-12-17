import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FlipbookEmbed } from "@/components/magazine/FlipbookEmbed";
import { PageShell } from "@/components/layout/PageShell";
import { getIssueBySlug, magazine } from "@/content/magazine";
import styles from "../../magazine.module.css";

export async function generateMetadata({
  params,
}: PageProps<"/magazine/issues/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const issue = getIssueBySlug(slug);
  if (!issue) return { title: magazine.brand };
  return {
    title: `${issue.title} | ${magazine.brand}`,
    description: issue.lede,
  };
}

export function generateStaticParams() {
  return magazine.issues.map((issue) => ({ slug: issue.slug }));
}

export default async function MagazineIssuePage({
  params,
}: PageProps<"/magazine/issues/[slug]">) {
  const { slug } = await params;
  const issue = getIssueBySlug(slug);
  if (!issue) notFound();

  return (
    <main>
      <PageShell>
        <div className={styles.wrap}>
          <header className={styles.header}>
            <p className={styles.kicker}>
              <Link href="/magazine">{magazine.brand}</Link>
            </p>
            <h1 className={styles.title}>{issue.title}</h1>
            <p className={styles.issueSeason}>{issue.season}</p>
            <p className={styles.lede}>{issue.lede}</p>
          </header>
          <FlipbookEmbed issue={issue} />
        </div>
      </PageShell>
    </main>
  );
}
