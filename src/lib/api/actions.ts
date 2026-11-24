"use server";

import { apiPost, isApiConfigured } from "./client";
import type { FormState } from "./form-state";
import type {
  CreateRegistrationRequest,
  EnquiryRequest,
  ErrorBody,
  NewsletterRequest,
  Registration,
} from "./types";

export type { FormState } from "./form-state";

const NEWSLETTER_SUCCESS = "Thanks for submitting.";
const ENQUIRY_SUCCESS = "Thanks — we have received your message.";
const REGISTRATION_CONFIRMED = "You are registered. We look forward to seeing you.";
const REGISTRATION_PENDING =
  "Your place is reserved. Payment details will follow — checkout is not open yet.";

function errorMessage(error: ErrorBody | null, fallback: string): string {
  if (!error) {
    return fallback;
  }
  if (!error.details?.length) {
    return error.message;
  }
  const details = error.details.map((item) => `${item.field}: ${item.issue}`).join(" ");
  return `${error.message} ${details}`;
}

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function subscribeNewsletter(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = readString(formData, "email");
  if (!email) {
    return { status: "error", message: "Please enter a valid email address." };
  }

  if (!isApiConfigured()) {
    return { status: "success", message: NEWSLETTER_SUCCESS };
  }

  const body: NewsletterRequest = {
    email,
    source: readString(formData, "source") || "homepage_form",
  };
  const result = await apiPost<{ subscribed: boolean }>("/newsletter", body);
  if (!result.ok) {
    return {
      status: "error",
      message: errorMessage(result.error, "Unable to subscribe just now. Please try again."),
    };
  }
  return { status: "success", message: NEWSLETTER_SUCCESS };
}

const TOPICS = new Set<EnquiryRequest["topic"]>([
  "experience",
  "business",
  "practitioner",
  "other",
]);

export async function submitEnquiry(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = readString(formData, "name");
  const email = readString(formData, "email");
  const phone = readString(formData, "phone");
  const topicValue = readString(formData, "topic");
  const body = readString(formData, "body");

  if (!name || name.length > 120) {
    return { status: "error", message: "Please enter your name." };
  }
  if (!email) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  if (!TOPICS.has(topicValue as EnquiryRequest["topic"])) {
    return { status: "error", message: "Please choose a topic." };
  }
  if (body.length < 10 || body.length > 4000) {
    return { status: "error", message: "Please write a message of at least 10 characters." };
  }

  if (!isApiConfigured()) {
    return { status: "success", message: ENQUIRY_SUCCESS };
  }

  const payload: EnquiryRequest = {
    name,
    email,
    phone: phone || null,
    topic: topicValue as EnquiryRequest["topic"],
    body,
  };
  const result = await apiPost<{ id: string; created_at: string }>("/enquiries", payload);
  if (!result.ok) {
    return {
      status: "error",
      message: errorMessage(result.error, "Unable to send your message just now. Please try again."),
    };
  }
  return { status: "success", message: ENQUIRY_SUCCESS };
}

export async function submitRegistration(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const eventId = readString(formData, "event_id");
  const kind = readString(formData, "event_kind");
  const name = readString(formData, "name");
  const email = readString(formData, "email");
  const ticketTypeId = readString(formData, "ticket_type_id");
  const idempotencyKey = readString(formData, "idempotency_key");

  if (!eventId || !idempotencyKey) {
    return { status: "error", message: "This form is missing required event details." };
  }
  if (!name || name.length > 120) {
    return { status: "error", message: "Please enter your name." };
  }
  if (!email) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  if (kind === "paid_ticket" && !ticketTypeId) {
    return { status: "error", message: "Please choose a ticket type." };
  }

  if (!isApiConfigured()) {
    return { status: "success", message: REGISTRATION_CONFIRMED };
  }

  const payload: CreateRegistrationRequest = {
    name,
    email,
    ticket_type_id: kind === "paid_ticket" ? ticketTypeId : null,
  };
  const result = await apiPost<Registration>(
    `/events/${eventId}/registrations`,
    payload,
    { "Idempotency-Key": idempotencyKey },
  );
  if (!result.ok) {
    return {
      status: "error",
      message: errorMessage(
        result.error,
        result.status === 409
          ? "This event has reached full capacity."
          : "Unable to complete your registration just now. Please try again.",
      ),
    };
  }

  if (result.data.status === "pending_payment") {
    return { status: "success", message: REGISTRATION_PENDING };
  }
  return { status: "success", message: REGISTRATION_CONFIRMED };
}
