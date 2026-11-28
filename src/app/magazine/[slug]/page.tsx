import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { CataloguePage } from "@/components/catalogue/CataloguePage";
import catalogue from "@/components/catalogue/CataloguePage.module.css";
import { CoverImage } from "@/components/ui/CoverImage";
import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";
import { getArticle } from "@/lib/api/catalogue";
import { formatEventDateTime } from "@/lib/format";

export async function generateMetadata({
  params,
}: PageProps<"/magazine/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const result = await getArticle(slug);
  if (result.status !== "ok") return { title: stubs.magazine.title };
  return {
    title: result.data.seo_title ?? result.data.title,
    description: result.data.seo_description ?? result.data.excerpt,
  };
}

export default function ArticleDetailPage({
  params,
}: PageProps<"/magazine/[slug]">) {
  return (
    <Suspense
      fallback={
        <CataloguePage title={stubs.magazine.title} lede={stubs.magazine.lede}>
          <p>Loading story…</p>
        </CataloguePage>
      }
    >
      <ArticleDetail params={params} />
    </Suspense>
  );
}

export async function ArticleDetail({
  params,
}: {
  params: PageProps<"/magazine/[slug]">["params"];
}) {
  const { slug } = await params;
  const result = await getArticle(slug);

  if (result.status === "not_found") notFound();
  if (result.status === "unavailable") {
    return (
      <StubPage
        label="Temporarily unavailable"
        title={stubs.magazine.title}
        lede="This story could not be loaded. Try again shortly."
      />
    );
  }

  const article = result.data;

  return (
    <CataloguePage title={article.title} lede={article.excerpt}>
      {article.cover_image ? (
        <CoverImage
          src={article.cover_image.url}
          alt={article.cover_image.alt}
          className={catalogue.cover}
        />
      ) : null}
      <div className={catalogue.detail}>
        {article.published_at ? (
          <p className={catalogue.meta}>{formatEventDateTime(article.published_at)}</p>
        ) : null}
        <p className={catalogue.cardMeta}>{article.author_name}</p>
        {article.tags.length > 0 ? (
          <p className={catalogue.tags}>
            {article.tags.map((tag) => (
              <Link key={tag} href={`/magazine?tag=${encodeURIComponent(tag)}`}>
                {tag}
              </Link>
            ))}
          </p>
        ) : null}
        <div className={catalogue.body}>
          <Markdown>{article.body}</Markdown>
        </div>
      </div>
    </CataloguePage>
  );
}
