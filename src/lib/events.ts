import type { HomeEvent } from "@/content/home";
import type { EventKind, EventRead } from "@/lib/api/types";
import { formatEventDate } from "@/lib/format";

export function eventAction(kind: EventKind): string {
  return kind === "paid_ticket" ? "Buy Tickets" : "RSVP";
}

export function eventToCard(event: EventRead): Omit<HomeEvent, "image"> {
  return {
    title: event.title,
    date: formatEventDate(event.starts_at),
    place: event.venue?.name ?? "To be confirmed",
    action: eventAction(event.kind),
    href: `/events/${event.slug}`,
    badge: event.membership_offer ? "Membership Offer" : undefined,
  };
}

export function eventToFeature(event: EventRead): HomeEvent {
  const card = eventToCard(event);
  const cover = event.cover_image;
  if (!cover?.url) return card;
  return {
    ...card,
    image: { src: cover.url, alt: cover.alt },
  };
}
