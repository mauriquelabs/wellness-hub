"use server";

import { apiPost, formatApiError, getApiUrl } from "./client";
import type {
  EnquiryCreate,
  EnquiryTopic,
  NewsletterRequest,
  RegistrationCreate,
} from "./types";

export type FormState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const LOCAL_SUCCESS = "Thanks for submitting.";

function readString(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

const TOPICS = new Set<EnquiryTopic>([
  "experience",
  "business",
  "practitioner",
  "other",
]);

export async function subscribeNewsletter(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = readString(formData, "email");
  if (!email) return { status: "error", message: "Enter a valid email address." };

  if (!getApiUrl()) return { status: "success", message: LOCAL_SUCCESS };

  const payload: NewsletterRequest = {
    email,
    source: "homepage_form",
  };
  const result = await apiPost<{ subscribed: boolean }>("/v1/newsletter", payload);
  if (!result) return { status: "success", message: LOCAL_SUCCESS };
  if (result.ok) return { status: "success", message: LOCAL_SUCCESS };
  return { status: "error", message: formatApiError(result) };
}

export async function submitEnquiry(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = readString(formData, "name");
  const email = readString(formData, "email");
  const phone = readString(formData, "phone");
  const topicValue = readString(formData, "topic");
  const body = readString(formData, "body");

  if (!name || !email || !TOPICS.has(topicValue as EnquiryTopic) || !body) {
    return {
      status: "error",
      message: "Please complete the form with a message.",
    };
  }

  if (!getApiUrl()) return { status: "success", message: LOCAL_SUCCESS };

  const payload: EnquiryCreate = {
    name,
    email,
    phone: phone || null,
    topic: topicValue as EnquiryTopic,
    body,
  };
  const result = await apiPost<{ id: string; created_at: string }>(
    "/v1/enquiries",
    payload,
  );
  if (!result) return { status: "success", message: LOCAL_SUCCESS };
  if (result.ok) return { status: "success", message: LOCAL_SUCCESS };
  return { status: "error", message: formatApiError(result) };
}

function registrationMessage(status: string): string {
  if (status === "pending_payment") {
    return "Your ticket is reserved. Payment will open here when checkout is ready.";
  }
  return "You're registered. We'll be in touch with the details.";
}

function registrationStatus(data: unknown, kind: string): string {
  if (data && typeof data === "object") {
    const record = data as { status?: unknown; data?: { status?: unknown } };
    if (typeof record.status === "string") return record.status;
    if (record.data && typeof record.data.status === "string") {
      return record.data.status;
    }
  }
  return kind === "paid_ticket" ? "pending_payment" : "confirmed";
}

export async function createRegistration(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const eventId = readString(formData, "event_id");
  const idempotencyKey = readString(formData, "idempotency_key");
  const kind = readString(formData, "kind");
  const name = readString(formData, "name");
  const email = readString(formData, "email");
  const ticketTypeId = readString(formData, "ticket_type_id");

  if (!eventId || !name || !email) {
    return { status: "error", message: "Please enter your name and email." };
  }

  if (kind === "paid_ticket" && !ticketTypeId) {
    return { status: "error", message: "Choose a ticket type." };
  }

  if (!getApiUrl()) {
    return {
      status: "success",
      message: registrationMessage(
        kind === "paid_ticket" ? "pending_payment" : "confirmed",
      ),
    };
  }

  if (!idempotencyKey) {
    return { status: "error", message: "Missing registration key. Refresh and try again." };
  }

  const payload: RegistrationCreate = {
    name,
    email,
    ticket_type_id: kind === "paid_ticket" ? ticketTypeId : null,
    source: "site",
  };

  const result = await apiPost<unknown>(
    `/v1/events/${eventId}/registrations`,
    payload,
    { "Idempotency-Key": idempotencyKey },
  );

  if (!result) {
    return { status: "success", message: registrationMessage("confirmed") };
  }
  if (result.ok) {
    return {
      status: "success",
      message: registrationMessage(registrationStatus(result.data, kind)),
    };
  }
  return { status: "error", message: formatApiError(result) };
}
