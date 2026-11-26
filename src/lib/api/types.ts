import type { components } from "./schema";

export type EventRead = components["schemas"]["EventRead"];
export type ListingRead = components["schemas"]["ListingRead"];
export type ArticleRead = components["schemas"]["ArticleRead"];
export type CategoryRead = components["schemas"]["CategoryRead"];
export type PlanRead = components["schemas"]["PlanRead"];
export type PartnerRead = components["schemas"]["PartnerRead"];
export type TicketTypeRead = components["schemas"]["TicketTypeRead"];
export type MediaRead = components["schemas"]["MediaRead"];
export type PageMeta = components["schemas"]["PageMeta"];
export type RegistrationCreate = components["schemas"]["RegistrationCreate"];
export type RegistrationRead = components["schemas"]["RegistrationRead"];
export type EnquiryCreate = components["schemas"]["EnquiryCreate"];
export type NewsletterRequest = components["schemas"]["NewsletterRequest"];
export type EnquiryTopic = EnquiryCreate["topic"];
export type EventKind = EventRead["kind"];
export type ListingKind = "practitioner" | "business";
export type CategoryKind = "practice" | "business" | "both";

export type CursorPage<T> = {
  data: T[];
  meta: PageMeta;
};

export type ResourceResult<T> =
  | { status: "ok"; data: T }
  | { status: "not_found" }
  | { status: "unavailable" };

export type ApiWriteResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; body: unknown };
