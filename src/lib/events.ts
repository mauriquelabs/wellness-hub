import type { HomeEvent } from "@/content/home";
import type { EventKind, EventRead } from "@/lib/api/types";
import { formatEventDate } from "@/lib/format";

export function asEventKind(kind: string): EventKind {
  if (kind === "paid_ticket" || kind === "members_offer" || kind === "free_rsvp") {
    return kind;
  }
  return "free_rsvp";
}

export function eventAction(kind: string): string {
  return asEventKind(kind) === "paid_ticket" ? "Buy Tickets" : "RSVP";
}

export function eventToCard(event: EventRead): HomeEvent {
  return {
    title: event.title,
    date: formatEventDate(event.starts_at),
    place: event.venue?.name ?? "To be confirmed",
    action: eventAction(event.kind),
    href: `/events/${event.slug}`,
    badge: event.membership_offer ? "Membership Offer" : undefined,
  };
}
