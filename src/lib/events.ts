import type { HomeEvent } from "@/content/home";
import type { EventKind, EventSummary } from "@/lib/api/types";
import { formatEventDate } from "@/lib/format";

export function eventAction(kind: EventKind): string {
  return kind === "paid_ticket" ? "Buy Tickets" : "RSVP";
}

export function eventToCard(event: EventSummary): HomeEvent {
  return {
    title: event.title,
    date: formatEventDate(event.starts_at),
    place: event.venue?.name ?? "To be confirmed",
    action: eventAction(event.kind),
    href: `/events/${event.slug}`,
    badge: event.membership_offer ? "Membership Offer" : undefined,
  };
}
