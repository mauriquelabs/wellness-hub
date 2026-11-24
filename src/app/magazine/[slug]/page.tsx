import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { PageShell } from "@/components/layout/PageShell";
import { DynamicMarker } from "@/components/layout/DynamicMarker";
import { MediaImage } from "@/components/media/MediaImage";
import { CatalogueLoading } from "@/components/catalogue/CatalogueLoading";
import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";
import { getArticle } from "@/lib/api/catalogue";
import { formatPublishedDate } from "@/lib/format";
import styles from "@/components/catalogue/detail.module.css";

export async function generateMetadata({
  params,
}: PageProps<"/magazine/[slug]">) {
  const { slug } = await params;
  const result = await getArticle(slug);
  if (result.status !== "ok") {
    return { title: stubs.magazine.title };
  }
  return {
    title: result.data.seo_title ?? result.data.title,
    description: result.data.seo_description ?? result.data.excerpt,
  };
}

async function ArticleContent({
  params,
}: {
  params: PageProps<"/magazine/[slug]">["params"];
}) {
  const { slug } = await params;
  const result = await getArticle(slug);

  if (result.status === "not_found") {
    notFound();
  }

  if (result.status === "unavailable") {
    return (
      <StubPage
        title={stubs.magazine.title}
        lede="This story is temporarily unavailable. Please try again shortly."
      />
    );
  }

  const article = result.data;

  return (
    <main>
      <PageShell>
        <article className={styles.wrap}>
          {article.cover_image ? (
            <MediaImage asset={article.cover_image} className={styles.cover} />
          ) : null}
          <header className={styles.meta}>
            <p className={styles.eyebrow}>
              {article.author_name} · {formatPublishedDate(article.published_at)}
            </p>
            <h1 className={styles.title}>{article.title}</h1>
            <p className={styles.lede}>{article.excerpt}</p>
          </header>
          <div className={styles.body}>
            <Markdown>{article.body}</Markdown>
          </div>
          {article.tags.length > 0 ? (
            <p className={styles.tags}>
              {article.tags.map((tag) => (
                <Link
                  className={styles.tag}
                  key={tag}
                  href={`/magazine?tag=${encodeURIComponent(tag)}`}
                >
                  {tag}
                </Link>
              ))}
            </p>
          ) : null}
        </article>
      </PageShell>
    </main>
  );
}

export default function ArticlePage({ params }: PageProps<"/magazine/[slug]">) {
  return (
    <>
      <DynamicMarker />
      <Suspense
        fallback={
          <CatalogueLoading title={stubs.magazine.title} lede={stubs.magazine.lede} />
        }
      >
        <ArticleContent params={params} />
      </Suspense>
    </>
  );
}
