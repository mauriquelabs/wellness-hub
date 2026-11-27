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
import { listCategories, listListings } from "@/lib/api/catalogue";
import type { ListingKind } from "@/lib/api/types";
import { firstParam, hrefWithQuery } from "@/lib/search-params";

export const metadata = { title: stubs.directory.title };

const kinds: { value?: ListingKind; label: string }[] = [
  { label: "All" },
  { value: "practitioner", label: "Practitioners" },
  { value: "business", label: "Businesses" },
];

function asKind(value: string | undefined): ListingKind | undefined {
  if (value === "practitioner" || value === "business") return value;
  return undefined;
}

export default function DirectoryPage({
  searchParams,
}: PageProps<"/directory">) {
  return (
    <Suspense
      fallback={<StubPage title={stubs.directory.title} lede={stubs.directory.lede} />}
    >
      <DirectoryResults searchParams={searchParams} />
    </Suspense>
  );
}

export async function DirectoryResults({
  searchParams,
}: {
  searchParams: PageProps<"/directory">["searchParams"];
}) {
  const params = await searchParams;
  const kind = asKind(firstParam(params.kind));
  const category = firstParam(params.category);
  const cursor = firstParam(params.cursor);
  const [listings, categories] = await Promise.all([
    listListings({ kind, category, cursor, limit: 20 }),
    listCategories(),
  ]);

  if (!listings) {
    return <StubPage title={stubs.directory.title} lede={stubs.directory.lede} />;
  }

  const keep = { kind, category };

  return (
    <CataloguePage title={stubs.directory.title} lede={stubs.directory.lede}>
      <FilterBar path="/directory" param="kind" items={kinds} current={kind} keep={{ category }} />
      {categories && categories.length > 0 ? (
        <FilterBar
          path="/directory"
          param="category"
          current={category}
          keep={{ kind }}
          items={[
            { label: "All categories" },
            ...categories.map((item) => ({ value: item.slug, label: item.name })),
          ]}
        />
      ) : null}
      {listings.data.length === 0 ? (
        <CatalogueEmpty>No listings match these filters.</CatalogueEmpty>
      ) : (
        <div className={catalogue.grid}>
          {listings.data.map((listing) => (
            <article className={catalogue.card} key={listing.id}>
              {listing.featured ? <p className={catalogue.meta}>Featured</p> : null}
              <p className={catalogue.meta}>
                {listing.kind === "practitioner" ? "Practitioner" : "Business"}
              </p>
              <h2 className={catalogue.cardTitle}>{listing.name}</h2>
              <p className={catalogue.cardMeta}>{listing.locality}</p>
              <p>{listing.summary}</p>
              <Link className={catalogue.cardAction} href={`/directory/${listing.slug}`}>
                View profile
              </Link>
            </article>
          ))}
        </div>
      )}
      {listings.meta.has_more && listings.meta.next_cursor ? (
        <CatalogueMore
          href={hrefWithQuery("/directory", {
            ...keep,
            cursor: listings.meta.next_cursor,
          })}
        />
      ) : null}
    </CataloguePage>
  );
}
