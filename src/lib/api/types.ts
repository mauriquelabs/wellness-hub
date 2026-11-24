import type { components } from "./schema";

export type EventSummary = components["schemas"]["EventSummary"];
export type EventDetail = components["schemas"]["EventDetail"];
export type Registration = components["schemas"]["Registration"];
export type CreateRegistrationRequest =
  components["schemas"]["CreateRegistrationRequest"];
export type Category = components["schemas"]["Category"];
export type ListingSummary = components["schemas"]["ListingSummary"];
export type ListingDetail = components["schemas"]["ListingDetail"];
export type Plan = components["schemas"]["Plan"];
export type ArticleSummary = components["schemas"]["ArticleSummary"];
export type ArticleDetail = components["schemas"]["ArticleDetail"];
export type Partner = components["schemas"]["Partner"];
export type TicketType = components["schemas"]["TicketType"];
export type MediaAsset = components["schemas"]["MediaAsset"];
export type CursorMeta = components["schemas"]["CursorMeta"];
export type ErrorResponse = components["schemas"]["ErrorResponse"];
export type NewsletterRequest = components["schemas"]["NewsletterRequest"];
export type EnquiryRequest = components["schemas"]["EnquiryRequest"];
export type EnquiryTopic = EnquiryRequest["topic"];
export type EventKind = EventSummary["kind"];
export type ListingKind = ListingSummary["kind"];
export type CategoryKind = Category["kind"];

export type CursorPage<T> = {
  data: T[];
  meta: CursorMeta;
};

export type ResourceResult<T> =
  | { status: "ok"; data: T }
  | { status: "not_found" }
  | { status: "unavailable" };

export type ApiWriteResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; error: ErrorResponse | null };
