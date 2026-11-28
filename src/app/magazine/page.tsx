import Link from "next/link";
import { Suspense } from "react";
import { FilterBar } from "@/components/catalogue/FilterBar";
import {
  CatalogueEmpty,
  CatalogueMore,
  CataloguePage,
} from "@/components/catalogue/CataloguePage";
import catalogue from "@/components/catalogue/CataloguePage.module.css";
import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";
import { listArticles } from "@/lib/api/catalogue";
import { formatEventDate } from "@/lib/format";
import { firstParam, hrefWithQuery } from "@/lib/search-params";

export const metadata = { title: stubs.magazine.title };

export default function MagazinePage({
  searchParams,
}: PageProps<"/magazine">) {
  return (
    <Suspense
      fallback={<StubPage title={stubs.magazine.title} lede={stubs.magazine.lede} />}
    >
      <MagazineResults searchParams={searchParams} />
    </Suspense>
  );
}

export async function MagazineResults({
  searchParams,
}: {
  searchParams: PageProps<"/magazine">["searchParams"];
}) {
  const params = await searchParams;
  const tag = firstParam(params.tag);
  const cursor = firstParam(params.cursor);
  const result = await listArticles({ tag, cursor, limit: 20 });

  if (!result) {
    return <StubPage title={stubs.magazine.title} lede={stubs.magazine.lede} />;
  }

  const tags = [...new Set(result.data.flatMap((article) => article.tags))];

  return (
    <CataloguePage title={stubs.magazine.title} lede={stubs.magazine.lede}>
      {tags.length > 0 || tag ? (
        <FilterBar
          path="/magazine"
          param="tag"
          current={tag}
          items={[
            { label: "All stories" },
            ...tags.map((item) => ({ value: item, label: item })),
          ]}
        />
      ) : null}
      {result.data.length === 0 ? (
        <CatalogueEmpty>No magazine stories are published yet.</CatalogueEmpty>
      ) : (
        <div className={catalogue.grid}>
          {result.data.map((article) => (
            <article className={catalogue.card} key={article.id}>
              {article.published_at ? (
                <p className={catalogue.meta}>{formatEventDate(article.published_at)}</p>
              ) : null}
              <h2 className={catalogue.cardTitle}>{article.title}</h2>
              <p className={catalogue.cardMeta}>{article.author_name}</p>
              <p>{article.excerpt}</p>
              <Link className={catalogue.cardAction} href={`/magazine/${article.slug}`}>
                Read
              </Link>
            </article>
          ))}
        </div>
      )}
      {result.meta.has_more && result.meta.next_cursor ? (
        <CatalogueMore
          href={hrefWithQuery("/magazine", { tag, cursor: result.meta.next_cursor })}
        />
      ) : null}
    </CataloguePage>
  );
}
