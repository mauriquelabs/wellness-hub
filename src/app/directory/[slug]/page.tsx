import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CataloguePage } from "@/components/catalogue/CataloguePage";
import catalogue from "@/components/catalogue/CataloguePage.module.css";
import { CoverImage } from "@/components/ui/CoverImage";
import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";
import { getListing } from "@/lib/api/catalogue";

export async function generateMetadata({
  params,
}: PageProps<"/directory/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const result = await getListing(slug);
  if (result.status !== "ok") return { title: stubs.directory.title };
  return { title: result.data.name, description: result.data.summary };
}

export default function ListingDetailPage({
  params,
}: PageProps<"/directory/[slug]">) {
  return (
    <Suspense
      fallback={
        <CataloguePage title={stubs.directory.title} lede={stubs.directory.lede}>
          <p>Loading listing…</p>
        </CataloguePage>
      }
    >
      <ListingDetail params={params} />
    </Suspense>
  );
}

export async function ListingDetail({
  params,
}: {
  params: PageProps<"/directory/[slug]">["params"];
}) {
  const { slug } = await params;
  const result = await getListing(slug);

  if (result.status === "not_found") notFound();
  if (result.status === "unavailable") {
    return (
      <StubPage
        label="Temporarily unavailable"
        title={stubs.directory.title}
        lede="This listing could not be loaded. Try again shortly."
      />
    );
  }

  const listing = result.data;
  const categories = listing.categories ?? [];
  const media = listing.media ?? [];

  return (
    <CataloguePage title={listing.name} lede={listing.summary}>
      {listing.cover_image ? (
        <CoverImage
          src={listing.cover_image.url}
          alt={listing.cover_image.alt}
          className={catalogue.cover}
        />
      ) : null}
      <div className={catalogue.detail}>
        <p className={catalogue.meta}>
          {listing.kind === "practitioner" ? "Practitioner" : "Business"}
          {listing.featured ? " · Featured" : ""}
        </p>
        <p>{listing.locality}</p>
        {categories.length > 0 ? (
          <p className={catalogue.cardMeta}>
            {categories.map((category) => category.name).join(" · ")}
          </p>
        ) : null}
        <div className={catalogue.body}>
          <p>{listing.description}</p>
        </div>
        <div className={catalogue.contactList}>
          {listing.phone ? <p>{listing.phone}</p> : null}
          {listing.email ? (
            <a href={`mailto:${listing.email}`}>{listing.email}</a>
          ) : null}
          {listing.website ? (
            <a href={listing.website} rel="noreferrer noopener">
              {listing.website.replace(/^https?:\/\//, "")}
            </a>
          ) : null}
        </div>
        {media.length > 0 ? (
          <div className={catalogue.mediaGrid}>
            {media.map((asset) =>
              asset.kind === "image" ? (
                <CoverImage key={asset.id} src={asset.url} alt={asset.alt} />
              ) : (
                <a key={asset.id} href={asset.url} rel="noreferrer noopener">
                  {asset.alt}
                </a>
              ),
            )}
          </div>
        ) : null}
      </div>
    </CataloguePage>
  );
}
