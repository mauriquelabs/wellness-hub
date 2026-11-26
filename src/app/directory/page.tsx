import Link from "next/link";
import { Suspense } from "react";
import { PageIntro } from "@/components/catalogue/PageIntro";
import { PageShell } from "@/components/layout/PageShell";
import { CatalogueLoading } from "@/components/catalogue/CatalogueLoading";
import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";
import { listCategories, listListings } from "@/lib/api/catalogue";
import type { ListingSummary } from "@/lib/api/types";
import { firstParam, hrefWithQuery } from "@/lib/params";
import styles from "@/components/catalogue/catalogue.module.css";

export const metadata = { title: stubs.directory.title };

function listingKind(
  value: string | undefined,
): ListingSummary["kind"] | undefined {
  if (value === "practitioner" || value === "business") {
    return value;
  }
  return undefined;
}

async function DirectoryResults({
  searchParams,
}: {
  searchParams: PageProps<"/directory">["searchParams"];
}) {
  const params = await searchParams;
  const kind = listingKind(firstParam(params.kind));
  const category = firstParam(params.category);
  const cursor = firstParam(params.cursor);

  const [categoriesResult, listingsResult] = await Promise.all([
    listCategories(),
    listListings({ kind, category, cursor, limit: 20 }),
  ]);

  if (listingsResult.status === "unavailable") {
    return <StubPage title={stubs.directory.title} lede={stubs.directory.lede} />;
  }

  const categories =
    categoriesResult.status === "ok" ? categoriesResult.data : [];

  return (
    <main>
      <PageShell>
        <PageIntro title={stubs.directory.title} lede={stubs.directory.lede} />
        <nav className={styles.filters} aria-label="Directory filters">
          <Link
            className={styles.filter}
            href="/directory"
            aria-current={!kind && !category ? "page" : undefined}
          >
            All
          </Link>
          <Link
            className={styles.filter}
            href={hrefWithQuery("/directory", { kind: "practitioner", category })}
            aria-current={kind === "practitioner" ? "page" : undefined}
          >
            Practitioners
          </Link>
          <Link
            className={styles.filter}
            href={hrefWithQuery("/directory", { kind: "business", category })}
            aria-current={kind === "business" ? "page" : undefined}
          >
            Businesses
          </Link>
          {categories.map((item) => (
            <Link
              className={styles.filter}
              key={item.id}
              href={hrefWithQuery("/directory", { kind, category: item.slug })}
              aria-current={category === item.slug ? "page" : undefined}
            >
              {item.name}
            </Link>
          ))}
        </nav>
        {listingsResult.data.length === 0 ? (
          <p className={styles.empty}>No listings match these filters.</p>
        ) : (
          <div className={styles.grid}>
            {listingsResult.data.map((listing) => (
              <article className={styles.card} key={listing.id}>
                {listing.featured ? <p className={styles.eyebrow}>Featured</p> : null}
                <p className={styles.meta}>
                  {listing.kind === "practitioner" ? "Practitioner" : "Business"} ·{" "}
                  {listing.locality}
                </p>
                <h2 className={styles.title}>{listing.name}</h2>
                <p className={styles.summary}>{listing.summary}</p>
                <Link className={styles.action} href={`/directory/${listing.slug}`}>
                  View profile
                </Link>
              </article>
            ))}
          </div>
        )}
        {listingsResult.meta?.has_more && listingsResult.meta.next_cursor ? (
          <p>
            <Link
              className={styles.more}
              href={hrefWithQuery("/directory", {
                kind,
                category,
                cursor: listingsResult.meta.next_cursor,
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

export default function DirectoryPage({
  searchParams,
}: PageProps<"/directory">) {
  return (
    <Suspense
      fallback={<CatalogueLoading title={stubs.directory.title} lede={stubs.directory.lede} />}
    >
      <DirectoryResults searchParams={searchParams} />
    </Suspense>
  );
}
