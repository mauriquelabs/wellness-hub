import type { EventSummary } from "@/lib/api/types";
import { formatEventDate } from "@/lib/format";
import type { HomeEvent } from "@/content/home";

export function eventActionLabel(kind: EventSummary["kind"]): string {
  return kind === "paid_ticket" ? "Buy Tickets" : "RSVP";
}

export function eventToCard(event: EventSummary): HomeEvent {
  return {
    title: event.title,
    date: formatEventDate(event.starts_at),
    place: event.venue?.name ?? "To be confirmed",
    action: eventActionLabel(event.kind),
    href: `/events/${event.slug}`,
    ...(event.membership_offer ? { badge: "Membership Offer" } : {}),
  };
}
