import { apiDelete, apiGet, apiPatch, apiPost, getApiUrl } from "./client";
import type {
  CursorPage,
  EventCreate,
  EventRead,
  EventUpdate,
  RegistrationRead,
  TicketTypeCreate,
  TicketTypeRead,
  VenueCreate,
  VenueRead,
} from "./types";
import { authHeaders, getAdminToken } from "@/lib/admin/session";

function asCursorPage<T>(body: unknown): CursorPage<T> | null {
  if (!body || typeof body !== "object") return null;
  const record = body as { data?: unknown; meta?: unknown };
  if (!Array.isArray(record.data) || !record.meta || typeof record.meta !== "object") {
    return null;
  }
  const meta = record.meta as { next_cursor?: unknown; has_more?: unknown };
  return {
    data: record.data as T[],
    meta: {
      next_cursor: typeof meta.next_cursor === "string" ? meta.next_cursor : null,
      has_more: Boolean(meta.has_more),
    },
  };
}

function asData<T>(body: unknown): T | null {
  if (!body || typeof body !== "object" || !("data" in body)) return null;
  return (body as { data: T }).data ?? null;
}

async function requireAuth(): Promise<{ baseUrl: string; token: string } | null> {
  const baseUrl = getApiUrl();
  const token = await getAdminToken();
  if (!baseUrl || !token) return null;
  return { baseUrl, token };
}

export async function listAdminEvents(query?: {
  cursor?: string;
  limit?: number;
}): Promise<CursorPage<EventRead> | null> {
  const auth = await requireAuth();
  if (!auth) return null;
  const response = await apiGet(
    auth.baseUrl,
    "/v1/admin/events",
    query,
    authHeaders(auth.token),
  );
  if (!response || response.status < 200 || response.status >= 300) return null;
  return asCursorPage<EventRead>(response.body);
}

export async function getAdminEvent(eventId: string): Promise<EventRead | null> {
  const auth = await requireAuth();
  if (!auth) return null;
  const response = await apiGet(
    auth.baseUrl,
    `/v1/admin/events/${eventId}`,
    undefined,
    authHeaders(auth.token),
  );
  if (!response || response.status !== 200) return null;
  return asData<EventRead>(response.body);
}

export async function createAdminEvent(payload: EventCreate) {
  const auth = await requireAuth();
  if (!auth) return null;
  return apiPost<EventRead>(
    "/v1/admin/events",
    payload,
    authHeaders(auth.token),
  );
}

export async function updateAdminEvent(eventId: string, payload: EventUpdate) {
  const auth = await requireAuth();
  if (!auth) return null;
  return apiPatch<EventRead>(
    `/v1/admin/events/${eventId}`,
    payload,
    authHeaders(auth.token),
  );
}

export async function deleteAdminEvent(eventId: string) {
  const auth = await requireAuth();
  if (!auth) return null;
  return apiDelete(`/v1/admin/events/${eventId}`, authHeaders(auth.token));
}

export async function publishAdminEvent(eventId: string) {
  const auth = await requireAuth();
  if (!auth) return null;
  return apiPost<EventRead>(
    `/v1/admin/events/${eventId}/publish`,
    {},
    authHeaders(auth.token),
  );
}

export async function unpublishAdminEvent(eventId: string) {
  const auth = await requireAuth();
  if (!auth) return null;
  return apiPost<EventRead>(
    `/v1/admin/events/${eventId}/unpublish`,
    {},
    authHeaders(auth.token),
  );
}

export async function listAdminRegistrations(
  eventId: string,
): Promise<RegistrationRead[] | null> {
  const auth = await requireAuth();
  if (!auth) return null;
  const response = await apiGet(
    auth.baseUrl,
    `/v1/admin/events/${eventId}/registrations`,
    undefined,
    authHeaders(auth.token),
  );
  if (!response || response.status !== 200) return null;
  return asData<RegistrationRead[]>(response.body);
}

export async function listAdminVenues(query?: {
  cursor?: string;
  limit?: number;
}): Promise<CursorPage<VenueRead> | null> {
  const auth = await requireAuth();
  if (!auth) return null;
  const response = await apiGet(
    auth.baseUrl,
    "/v1/admin/venues",
    query,
    authHeaders(auth.token),
  );
  if (!response || response.status < 200 || response.status >= 300) return null;
  return asCursorPage<VenueRead>(response.body);
}

export async function createAdminVenue(payload: VenueCreate) {
  const auth = await requireAuth();
  if (!auth) return null;
  return apiPost<VenueRead>("/v1/admin/venues", payload, authHeaders(auth.token));
}

export async function createAdminTicketType(payload: TicketTypeCreate) {
  const auth = await requireAuth();
  if (!auth) return null;
  return apiPost<TicketTypeRead>(
    "/v1/admin/ticket-types",
    payload,
    authHeaders(auth.token),
  );
}

export async function deleteAdminTicketType(ticketId: string) {
  const auth = await requireAuth();
  if (!auth) return null;
  return apiDelete(`/v1/admin/ticket-types/${ticketId}`, authHeaders(auth.token));
}
