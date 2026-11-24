import Link from "next/link";
import { Suspense } from "react";
import { PageIntro } from "@/components/catalogue/PageIntro";
import { PageShell } from "@/components/layout/PageShell";
import { CatalogueLoading } from "@/components/catalogue/CatalogueLoading";
import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";
import { listArticles } from "@/lib/api/catalogue";
import { formatPublishedDate } from "@/lib/format";
import { firstParam, hrefWithQuery } from "@/lib/params";
import styles from "@/components/catalogue/catalogue.module.css";

export const metadata = { title: stubs.magazine.title };

async function ArticleList({
  searchParams,
}: {
  searchParams: PageProps<"/magazine">["searchParams"];
}) {
  const params = await searchParams;
  const tag = firstParam(params.tag);
  const cursor = firstParam(params.cursor);
  const result = await listArticles({ tag, cursor, limit: 20 });

  if (result.status === "unavailable") {
    return <StubPage title={stubs.magazine.title} lede={stubs.magazine.lede} />;
  }

  return (
    <main>
      <PageShell>
        <PageIntro title={stubs.magazine.title} lede={stubs.magazine.lede} />
        {tag ? (
          <p className={styles.status}>
            Showing “{tag}”.{" "}
            <Link className={styles.inlineMore} href="/magazine">
              All stories
            </Link>
          </p>
        ) : null}
        {result.data.length === 0 ? (
          <p className={styles.empty}>No published stories right now.</p>
        ) : (
          <div className={styles.grid}>
            {result.data.map((article) => (
              <article className={styles.card} key={article.id}>
                <p className={styles.meta}>
                  {article.author_name} · {formatPublishedDate(article.published_at)}
                </p>
                <h2 className={styles.title}>{article.title}</h2>
                <p className={styles.summary}>{article.excerpt}</p>
                <Link className={styles.action} href={`/magazine/${article.slug}`}>
                  Read
                </Link>
              </article>
            ))}
          </div>
        )}
        {result.meta?.has_more && result.meta.next_cursor ? (
          <p>
            <Link
              className={styles.more}
              href={hrefWithQuery("/magazine", {
                tag,
                cursor: result.meta.next_cursor,
              })}
            >
              More
            </Link>
          </p>
        ) : null}
      </PageShell>
    </main>
  );
}

export default function MagazinePage({ searchParams }: PageProps<"/magazine">) {
  return (
    <Suspense
      fallback={<CatalogueLoading title={stubs.magazine.title} lede={stubs.magazine.lede} />}
    >
      <ArticleList searchParams={searchParams} />
    </Suspense>
  );
}
