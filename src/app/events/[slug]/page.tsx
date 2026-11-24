import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { DynamicMarker } from "@/components/layout/DynamicMarker";
import { RegistrationForm } from "@/components/forms/RegistrationForm";
import { MediaImage } from "@/components/media/MediaImage";
import { CatalogueLoading } from "@/components/catalogue/CatalogueLoading";
import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";
import { getEvent } from "@/lib/api/catalogue";
import { eventActionLabel } from "@/lib/events";
import { formatEventDateTime, formatPrice } from "@/lib/format";
import styles from "@/components/catalogue/detail.module.css";

export async function generateMetadata({
  params,
}: PageProps<"/events/[slug]">) {
  const { slug } = await params;
  const result = await getEvent(slug);
  if (result.status !== "ok") {
    return { title: stubs.events.title };
  }
  return { title: result.data.title };
}

async function EventContent({
  params,
}: {
  params: PageProps<"/events/[slug]">["params"];
}) {
  const { slug } = await params;
  const result = await getEvent(slug);

  if (result.status === "not_found") {
    notFound();
  }

  if (result.status === "unavailable") {
    return (
      <StubPage
        title={stubs.events.title}
        lede="This event is temporarily unavailable. Please try again shortly."
      />
    );
  }

  const event = result.data;
  const spots =
    event.spots_remaining === null || event.spots_remaining === undefined
      ? null
      : event.spots_remaining;

  return (
    <main>
      <PageShell>
        <article className={styles.wrap}>
          {event.cover_image ? (
            <MediaImage asset={event.cover_image} className={styles.cover} />
          ) : null}
          <header className={styles.meta}>
            <p className={styles.eyebrow}>{formatEventDateTime(event.starts_at)}</p>
            {event.membership_offer ? (
              <p className={styles.eyebrow}>Membership Offer</p>
            ) : null}
            <h1 className={styles.title}>{event.title}</h1>
            <p className={styles.lede}>{event.summary}</p>
            <p className={styles.place}>
              {event.venue
                ? [event.venue.name, event.venue.address, event.venue.locality]
                    .filter(Boolean)
                    .join(" · ")
                : "To be confirmed"}
            </p>
            {spots === null ? null : (
              <p className={styles.place}>
                {spots === 0 ? "Sold out" : `${spots} spots remaining`}
              </p>
            )}
          </header>
          <p className={styles.copy}>{event.description}</p>
          {event.ticket_types.length > 0 ? (
            <ul className={styles.tickets}>
              {event.ticket_types.map((ticket) => (
                <li className={styles.ticket} key={ticket.id}>
                  <span>{ticket.name}</span>
                  <span>
                    {formatPrice(ticket.price_cents, ticket.currency)}
                    {ticket.spots_remaining === null
                      ? ""
                      : ` · ${ticket.spots_remaining} left`}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
          <section>
            <h2 className={styles.eyebrow}>{eventActionLabel(event.kind)}</h2>
            <RegistrationForm event={event} />
          </section>
        </article>
      </PageShell>
    </main>
  );
}

export default function EventPage({ params }: PageProps<"/events/[slug]">) {
  return (
    <>
      <DynamicMarker />
      <Suspense
        fallback={<CatalogueLoading title={stubs.events.title} lede={stubs.events.lede} />}
      >
        <EventContent params={params} />
      </Suspense>
    </>
  );
}
