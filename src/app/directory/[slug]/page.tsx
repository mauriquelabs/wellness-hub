import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { DynamicMarker } from "@/components/layout/DynamicMarker";
import { MediaImage } from "@/components/media/MediaImage";
import { CatalogueLoading } from "@/components/catalogue/CatalogueLoading";
import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";
import { getListing } from "@/lib/api/catalogue";
import styles from "@/components/catalogue/detail.module.css";

export async function generateMetadata({
  params,
}: PageProps<"/directory/[slug]">) {
  const { slug } = await params;
  const result = await getListing(slug);
  if (result.status !== "ok") {
    return { title: stubs.directory.title };
  }
  return { title: result.data.name };
}

async function ListingContent({
  params,
}: {
  params: PageProps<"/directory/[slug]">["params"];
}) {
  const { slug } = await params;
  const result = await getListing(slug);

  if (result.status === "not_found") {
    notFound();
  }

  if (result.status === "unavailable") {
    return (
      <StubPage
        title={stubs.directory.title}
        lede="This listing is temporarily unavailable. Please try again shortly."
      />
    );
  }

  const listing = result.data;

  return (
    <main>
      <PageShell>
        <article className={styles.wrap}>
          {listing.cover_image ? (
            <MediaImage asset={listing.cover_image} className={styles.cover} />
          ) : null}
          <header className={styles.meta}>
            <p className={styles.eyebrow}>
              {listing.kind === "practitioner" ? "Practitioner" : "Business"} ·{" "}
              {listing.locality}
            </p>
            <h1 className={styles.title}>{listing.name}</h1>
            <p className={styles.lede}>{listing.summary}</p>
          </header>
          <p className={styles.copy}>{listing.description}</p>
          <div className={styles.contacts}>
            {listing.phone ? <p>{listing.phone}</p> : null}
            {listing.email ? (
              <p>
                <a href={`mailto:${listing.email}`}>{listing.email}</a>
              </p>
            ) : null}
            {listing.website ? (
              <p>
                <a href={listing.website} rel="noreferrer noopener">
                  {listing.website}
                </a>
              </p>
            ) : null}
          </div>
          {listing.media.length > 0 ? (
            <div className={styles.gallery}>
              {listing.media.map((asset) =>
                asset.kind === "image" ? (
                  <MediaImage key={asset.id} asset={asset} />
                ) : null,
              )}
            </div>
          ) : null}
        </article>
      </PageShell>
    </main>
  );
}

export default function ListingPage({
  params,
}: PageProps<"/directory/[slug]">) {
  return (
    <>
      <DynamicMarker />
      <Suspense
        fallback={
          <CatalogueLoading title={stubs.directory.title} lede={stubs.directory.lede} />
        }
      >
        <ListingContent params={params} />
      </Suspense>
    </>
  );
}
