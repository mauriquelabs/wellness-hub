import type { components } from "./schema";

export type CursorMeta = components["schemas"]["CursorMeta"];
export type ErrorBody = components["schemas"]["ErrorResponse"]["error"];
export type MediaAsset = components["schemas"]["MediaAsset"];
export type VenueSummary = components["schemas"]["VenueSummary"];
export type TicketType = components["schemas"]["TicketType"];
export type EventSummary = components["schemas"]["EventSummary"];
export type EventDetail = components["schemas"]["EventDetail"];
export type CreateRegistrationRequest =
  components["schemas"]["CreateRegistrationRequest"];
export type Registration = components["schemas"]["Registration"];
export type Category = components["schemas"]["Category"];
export type ListingSummary = components["schemas"]["ListingSummary"];
export type ListingDetail = components["schemas"]["ListingDetail"];
export type Plan = components["schemas"]["Plan"];
export type ArticleSummary = components["schemas"]["ArticleSummary"];
export type ArticleDetail = components["schemas"]["ArticleDetail"];
export type Partner = components["schemas"]["Partner"];
export type NewsletterRequest = components["schemas"]["NewsletterRequest"];
export type EnquiryRequest = components["schemas"]["EnquiryRequest"];

export type ListResult<T> =
  | { status: "ok"; data: T[]; meta?: CursorMeta }
  | { status: "unavailable" };

export type ResourceResult<T> =
  | { status: "ok"; data: T }
  | { status: "not_found" }
  | { status: "unavailable" };

export type MutationResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number | null; error: ErrorBody | null };
