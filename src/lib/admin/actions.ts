"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  createAdminEvent,
  createAdminTicketType,
  createAdminVenue,
  deleteAdminEvent,
  deleteAdminTicketType,
  publishAdminEvent,
  unpublishAdminEvent,
  updateAdminEvent,
} from "@/lib/api/admin";
import { apiPost, formatApiError, getApiUrl } from "@/lib/api/client";
import type {
  EventCreate,
  EventKind,
  EventUpdate,
  TokenData,
  VenueCreate,
} from "@/lib/api/types";
import { dublinLocalToIso } from "@/lib/admin/datetime";
import {
  canPublish,
  clearAdminToken,
  setAdminToken,
} from "@/lib/admin/session";

export type AdminFormState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

function readString(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

function readOptionalString(formData: FormData, key: string): string | null {
  const value = readString(formData, key);
  return value || null;
}

function readOptionalInt(formData: FormData, key: string): number | null {
  const value = readString(formData, key);
  if (!value) return null;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : null;
}

function readBool(formData: FormData, key: string): boolean {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

const KINDS = new Set<EventKind>(["free_rsvp", "paid_ticket", "members_offer"]);

function parseEventPayload(formData: FormData): EventCreate | { error: string } {
  const title = readString(formData, "title");
  const summary = readString(formData, "summary");
  const description = readString(formData, "description");
  const startsLocal = readString(formData, "starts_at");
  const endsLocal = readOptionalString(formData, "ends_at");
  const kind = readString(formData, "kind") as EventKind;

  if (!title || !summary || !description || !startsLocal || !KINDS.has(kind)) {
    return {
      error: "Title, summary, description, start time, and kind are required.",
    };
  }

  let starts_at: string;
  let ends_at: string | null = null;
  try {
    starts_at = dublinLocalToIso(startsLocal);
    if (endsLocal) ends_at = dublinLocalToIso(endsLocal);
  } catch {
    return { error: "Start and end times must be valid datetimes." };
  }

  return {
    title,
    slug: readOptionalString(formData, "slug"),
    summary,
    description,
    starts_at,
    ends_at,
    venue_id: readOptionalString(formData, "venue_id"),
    cover_media_id: null,
    kind,
    capacity: readOptionalInt(formData, "capacity"),
    membership_offer: readBool(formData, "membership_offer") || kind === "members_offer",
    wix_id: null,
  };
}

export async function loginAdmin(
  _prev: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  const email = readString(formData, "email");
  const password = readString(formData, "password");
  if (!email || !password) {
    return { status: "error", message: "Enter email and password." };
  }
  if (!getApiUrl()) {
    return {
      status: "error",
      message: "API_URL is not configured. Set it to the Greystones API origin.",
    };
  }

  const result = await apiPost<TokenData>("/v1/auth/login", { email, password });
  if (!result) {
    return { status: "error", message: "Could not reach the API." };
  }
  if (!result.ok) {
    return { status: "error", message: formatApiError(result) };
  }
  if (!canPublish(result.data.user.roles)) {
    return {
      status: "error",
      message: "This account cannot publish. Use an operator or admin login.",
    };
  }

  await setAdminToken(result.data.access_token);
  redirect("/admin/events");
}

export async function logoutAdmin(): Promise<void> {
  await clearAdminToken();
  redirect("/admin/login");
}

export async function createEventAction(
  _prev: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  const parsed = parseEventPayload(formData);
  if ("error" in parsed) return { status: "error", message: parsed.error };

  const result = await createAdminEvent(parsed);
  if (!result) return { status: "error", message: "Not signed in or API unavailable." };
  if (!result.ok) return { status: "error", message: formatApiError(result) };

  revalidatePath("/admin/events");
  redirect(`/admin/events/${result.data.id}`);
}

export async function updateEventAction(
  _prev: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  const eventId = readString(formData, "event_id");
  if (!eventId) return { status: "error", message: "Missing event id." };

  const parsed = parseEventPayload(formData);
  if ("error" in parsed) return { status: "error", message: parsed.error };

  const payload: EventUpdate = {
    title: parsed.title,
    slug: parsed.slug,
    summary: parsed.summary,
    description: parsed.description,
    starts_at: parsed.starts_at,
    ends_at: parsed.ends_at,
    venue_id: parsed.venue_id,
    kind: parsed.kind,
    capacity: parsed.capacity,
    membership_offer: parsed.membership_offer,
  };

  const result = await updateAdminEvent(eventId, payload);
  if (!result) return { status: "error", message: "Not signed in or API unavailable." };
  if (!result.ok) return { status: "error", message: formatApiError(result) };

  revalidatePath("/admin/events");
  revalidatePath(`/admin/events/${eventId}`);
  return { status: "success", message: "Event saved." };
}

export async function publishEventAction(eventId: string): Promise<AdminFormState> {
  const result = await publishAdminEvent(eventId);
  if (!result) return { status: "error", message: "Not signed in or API unavailable." };
  if (!result.ok) return { status: "error", message: formatApiError(result) };
  revalidatePath("/admin/events");
  revalidatePath(`/admin/events/${eventId}`);
  return { status: "success", message: "Event published." };
}

export async function unpublishEventAction(eventId: string): Promise<AdminFormState> {
  const result = await unpublishAdminEvent(eventId);
  if (!result) return { status: "error", message: "Not signed in or API unavailable." };
  if (!result.ok) return { status: "error", message: formatApiError(result) };
  revalidatePath("/admin/events");
  revalidatePath(`/admin/events/${eventId}`);
  return { status: "success", message: "Event unpublished." };
}

export async function deleteEventAction(eventId: string): Promise<AdminFormState> {
  const result = await deleteAdminEvent(eventId);
  if (!result) return { status: "error", message: "Not signed in or API unavailable." };
  if (!result.ok) return { status: "error", message: formatApiError(result) };
  revalidatePath("/admin/events");
  redirect("/admin/events");
}

export async function createVenueAction(
  _prev: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  const name = readString(formData, "name");
  const locality = readString(formData, "locality");
  if (!name || !locality) {
    return { status: "error", message: "Venue name and locality are required." };
  }

  const payload: VenueCreate = {
    name,
    locality,
    address: readOptionalString(formData, "address"),
    geo_lat: null,
    geo_lng: null,
    wix_id: null,
  };

  const result = await createAdminVenue(payload);
  if (!result) return { status: "error", message: "Not signed in or API unavailable." };
  if (!result.ok) return { status: "error", message: formatApiError(result) };

  revalidatePath("/admin/events/new");
  revalidatePath("/admin/events");
  return { status: "success", message: `Venue “${result.data.name}” created.` };
}

export async function createTicketTypeAction(
  _prev: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  const eventId = readString(formData, "event_id");
  const name = readString(formData, "name");
  const priceEuros = readString(formData, "price_euros");
  if (!eventId || !name || !priceEuros) {
    return { status: "error", message: "Ticket name and price are required." };
  }

  const euros = Number.parseFloat(priceEuros);
  if (!Number.isFinite(euros) || euros < 0) {
    return { status: "error", message: "Enter a valid price in euros." };
  }

  const result = await createAdminTicketType({
    event_id: eventId,
    name,
    price_cents: Math.round(euros * 100),
    currency: "EUR",
    quantity_total: readOptionalInt(formData, "quantity_total"),
  });
  if (!result) return { status: "error", message: "Not signed in or API unavailable." };
  if (!result.ok) return { status: "error", message: formatApiError(result) };

  revalidatePath(`/admin/events/${eventId}`);
  return { status: "success", message: "Ticket type added." };
}

export async function deleteTicketTypeAction(
  eventId: string,
  ticketId: string,
): Promise<AdminFormState> {
  const result = await deleteAdminTicketType(ticketId);
  if (!result) return { status: "error", message: "Not signed in or API unavailable." };
  if (!result.ok) return { status: "error", message: formatApiError(result) };
  revalidatePath(`/admin/events/${eventId}`);
  return { status: "success", message: "Ticket type removed." };
}
