import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CataloguePage } from "@/components/catalogue/CataloguePage";
import catalogue from "@/components/catalogue/CataloguePage.module.css";
import { CoverImage } from "@/components/ui/CoverImage";
import { RegistrationForm } from "@/components/events/RegistrationForm";
import { StubPage } from "@/components/ui/StubPage";
import { stubs } from "@/content/stubs";
import { getEvent } from "@/lib/api/catalogue";
import { asEventKind, eventAction } from "@/lib/events";
import {
  formatEventDateTime,
  formatEuroFromCents,
  formatSpotsRemaining,
} from "@/lib/format";

export async function generateMetadata({
  params,
}: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const result = await getEvent(slug);
  if (result.status !== "ok") return { title: stubs.events.title };
  return { title: result.data.title, description: result.data.summary };
}

export default function EventDetailPage({
  params,
}: PageProps<"/events/[slug]">) {
  return (
    <Suspense
      fallback={
        <CataloguePage title={stubs.events.title} lede={stubs.events.lede}>
          <p>Loading event…</p>
        </CataloguePage>
      }
    >
      <EventDetail params={params} />
    </Suspense>
  );
}

async function EventDetail({
  params,
}: {
  params: PageProps<"/events/[slug]">["params"];
}) {
  const { slug } = await params;
  const result = await getEvent(slug);

  if (result.status === "not_found") notFound();
  if (result.status === "unavailable") {
    return (
      <StubPage
        label="Temporarily unavailable"
        title={stubs.events.title}
        lede="This event could not be loaded. Try again shortly."
      />
    );
  }

  const event = result.data;
  const ticketTypes = event.ticket_types ?? [];
  const spots = formatSpotsRemaining(event.spots_remaining);
  const venueLine = event.venue
    ? [event.venue.name, event.venue.address, event.venue.locality]
        .filter(Boolean)
        .join(", ")
    : "To be confirmed";

  return (
    <CataloguePage title={event.title} lede={event.summary}>
      {event.cover_image ? (
        <CoverImage
          src={event.cover_image.url}
          alt={event.cover_image.alt}
          className={catalogue.cover}
        />
      ) : null}
      <div className={catalogue.detail}>
        <p className={catalogue.meta}>{formatEventDateTime(event.starts_at)}</p>
        {event.ends_at ? (
          <p className={catalogue.meta}>Until {formatEventDateTime(event.ends_at)}</p>
        ) : null}
        <p>{venueLine}</p>
        {spots ? <p className={catalogue.meta}>{spots}</p> : null}
        {event.membership_offer ? (
          <p className={catalogue.meta}>Membership Offer</p>
        ) : null}
        <div className={catalogue.body}>
          <p>{event.description}</p>
        </div>
        {ticketTypes.length > 0 ? (
          <div className={catalogue.tickets}>
            {ticketTypes.map((ticket) => (
              <article className={catalogue.ticket} key={ticket.id}>
                <p className={catalogue.cardTitle}>{ticket.name}</p>
                <p className={catalogue.price}>
                  {ticket.price_cents === 0
                    ? "Free"
                    : formatEuroFromCents(ticket.price_cents)}
                </p>
                {formatSpotsRemaining(ticket.spots_remaining) ? (
                  <p className={catalogue.cardMeta}>
                    {formatSpotsRemaining(ticket.spots_remaining)}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        ) : null}
        <h2 className={catalogue.cardTitle}>{eventAction(event.kind)}</h2>
        <RegistrationForm
          eventId={event.id}
          kind={asEventKind(event.kind)}
          ticketTypes={ticketTypes}
        />
      </div>
    </CataloguePage>
  );
}
