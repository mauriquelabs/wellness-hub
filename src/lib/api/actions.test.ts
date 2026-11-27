import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("./client", () => ({
  apiPost: vi.fn(),
  formatApiError: vi.fn(() => "Formatted error"),
  getApiUrl: vi.fn(),
}));

import { apiPost, formatApiError, getApiUrl } from "./client";
import {
  createRegistration,
  submitEnquiry,
  subscribeNewsletter,
} from "./actions";

const apiPostMock = vi.mocked(apiPost);
const getApiUrlMock = vi.mocked(getApiUrl);
const formatApiErrorMock = vi.mocked(formatApiError);

function form(entries: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(entries)) data.set(key, value);
  return data;
}

describe("server actions", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("validates and soft-succeeds newsletter", async () => {
    await expect(
      subscribeNewsletter({ status: "idle" }, form({ email: "" })),
    ).resolves.toMatchObject({ status: "error" });

    getApiUrlMock.mockReturnValue(null);
    await expect(
      subscribeNewsletter({ status: "idle" }, form({ email: "a@b.com" })),
    ).resolves.toEqual({ status: "success", message: "Thanks for submitting." });
  });

  it("posts newsletter and maps API errors", async () => {
    getApiUrlMock.mockReturnValue("https://api.example.com");
    apiPostMock.mockResolvedValue({
      ok: false,
      status: 422,
      body: { detail: "bad" },
    });
    await expect(
      subscribeNewsletter({ status: "idle" }, form({ email: "a@b.com" })),
    ).resolves.toEqual({ status: "error", message: "Formatted error" });
    expect(formatApiErrorMock).toHaveBeenCalled();

    apiPostMock.mockResolvedValue({ ok: true, data: { subscribed: true } });
    await expect(
      subscribeNewsletter({ status: "idle" }, form({ email: "a@b.com" })),
    ).resolves.toMatchObject({ status: "success" });

    apiPostMock.mockResolvedValue(null);
    await expect(
      subscribeNewsletter({ status: "idle" }, form({ email: "a@b.com" })),
    ).resolves.toMatchObject({ status: "success" });
  });

  it("validates enquiry and soft-succeeds without API", async () => {
    await expect(
      submitEnquiry(
        { status: "idle" },
        form({ name: "", email: "", topic: "", body: "" }),
      ),
    ).resolves.toMatchObject({ status: "error" });

    getApiUrlMock.mockReturnValue(null);
    await expect(
      submitEnquiry(
        { status: "idle" },
        form({
          name: "Ada",
          email: "ada@example.com",
          topic: "experience",
          body: "Hello there",
        }),
      ),
    ).resolves.toMatchObject({ status: "success" });
  });

  it("posts enquiry failures and successes", async () => {
    getApiUrlMock.mockReturnValue("https://api.example.com");
    apiPostMock.mockResolvedValue({ ok: false, status: 500, body: null });
    await expect(
      submitEnquiry(
        { status: "idle" },
        form({
          name: "Ada",
          email: "ada@example.com",
          topic: "other",
          body: "Hello there",
          phone: "01",
        }),
      ),
    ).resolves.toEqual({ status: "error", message: "Formatted error" });

    apiPostMock.mockResolvedValue({
      ok: true,
      data: { id: "1", created_at: "2026-01-01T00:00:00.000Z" },
    });
    await expect(
      submitEnquiry(
        { status: "idle" },
        form({
          name: "Ada",
          email: "ada@example.com",
          topic: "business",
          body: "Hello there",
        }),
      ),
    ).resolves.toMatchObject({ status: "success" });
  });

  it("validates registration and soft-succeeds", async () => {
    await expect(
      createRegistration(
        { status: "idle" },
        form({ event_id: "", name: "", email: "", kind: "free_rsvp" }),
      ),
    ).resolves.toMatchObject({ status: "error" });

    await expect(
      createRegistration(
        { status: "idle" },
        form({
          event_id: "evt",
          name: "Ada",
          email: "a@b.com",
          kind: "paid_ticket",
        }),
      ),
    ).resolves.toEqual({ status: "error", message: "Choose a ticket type." });

    getApiUrlMock.mockReturnValue(null);
    await expect(
      createRegistration(
        { status: "idle" },
        form({
          event_id: "evt",
          name: "Ada",
          email: "a@b.com",
          kind: "paid_ticket",
          ticket_type_id: "tt-1",
        }),
      ),
    ).resolves.toMatchObject({
      status: "success",
      message: expect.stringMatching(/reserved/i),
    });
  });

  it("requires idempotency key and maps registration results", async () => {
    getApiUrlMock.mockReturnValue("https://api.example.com");
    await expect(
      createRegistration(
        { status: "idle" },
        form({
          event_id: "evt",
          name: "Ada",
          email: "a@b.com",
          kind: "free_rsvp",
        }),
      ),
    ).resolves.toMatchObject({ status: "error" });

    apiPostMock.mockResolvedValue({
      ok: true,
      data: { status: "pending_payment" },
    });
    await expect(
      createRegistration(
        { status: "idle" },
        form({
          event_id: "evt",
          name: "Ada",
          email: "a@b.com",
          kind: "paid_ticket",
          ticket_type_id: "tt-1",
          idempotency_key: "idem-1",
        }),
      ),
    ).resolves.toMatchObject({
      status: "success",
      message: expect.stringMatching(/reserved/i),
    });

    apiPostMock.mockResolvedValue({ ok: true, data: { status: "confirmed" } });
    await expect(
      createRegistration(
        { status: "idle" },
        form({
          event_id: "evt",
          name: "Ada",
          email: "a@b.com",
          kind: "free_rsvp",
          idempotency_key: "idem-1",
        }),
      ),
    ).resolves.toMatchObject({
      status: "success",
      message: expect.stringMatching(/registered/i),
    });

    apiPostMock.mockResolvedValue({
      ok: true,
      data: { data: { status: "pending_payment" } },
    });
    await expect(
      createRegistration(
        { status: "idle" },
        form({
          event_id: "evt",
          name: "Ada",
          email: "a@b.com",
          kind: "paid_ticket",
          ticket_type_id: "tt-1",
          idempotency_key: "idem-1",
        }),
      ),
    ).resolves.toMatchObject({
      status: "success",
      message: expect.stringMatching(/reserved/i),
    });

    apiPostMock.mockResolvedValue(null);
    await expect(
      createRegistration(
        { status: "idle" },
        form({
          event_id: "evt",
          name: "Ada",
          email: "a@b.com",
          kind: "free_rsvp",
          idempotency_key: "idem-1",
        }),
      ),
    ).resolves.toMatchObject({
      status: "success",
      message: expect.stringMatching(/registered/i),
    });

    apiPostMock.mockResolvedValue({ ok: false, status: 409, body: null });
    await expect(
      createRegistration(
        { status: "idle" },
        form({
          event_id: "evt",
          name: "Ada",
          email: "a@b.com",
          kind: "free_rsvp",
          idempotency_key: "idem-1",
        }),
      ),
    ).resolves.toEqual({ status: "error", message: "Formatted error" });
  });
});
