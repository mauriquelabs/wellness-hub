import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { apiGet, apiPost, formatApiError, getApiUrl } from "./client";

describe("api client", () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.stubEnv("API_URL", "https://api.example.com/v1/");
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.unstubAllEnvs();
  });

  it("normalizes API_URL by stripping trailing slash and /v1", () => {
    expect(getApiUrl()).toBe("https://api.example.com");
    vi.stubEnv("API_URL", "   ");
    expect(getApiUrl()).toBeNull();
  });

  it("returns null from apiGet on network failure", async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error("offline")) as typeof fetch;
    await expect(apiGet("https://api.example.com", "/v1/events")).resolves.toBeNull();
  });

  it("gets JSON and skips empty query values", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      status: 200,
      ok: true,
      text: async () => JSON.stringify({ data: [] }),
    }) as typeof fetch;

    const result = await apiGet("https://api.example.com", "/v1/events", {
      cursor: "abc",
      tag: "",
      limit: 20,
      featured: null,
    });

    expect(globalThis.fetch).toHaveBeenCalledWith(
      "https://api.example.com/v1/events?cursor=abc&limit=20",
      expect.objectContaining({ method: "GET" }),
    );
    expect(result).toEqual({ status: 200, body: { data: [] } });
  });

  it("parses empty and invalid JSON bodies", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      status: 204,
      ok: true,
      text: async () => "",
    }) as typeof fetch;
    await expect(apiGet("https://api.example.com", "/v1/health")).resolves.toEqual({
      status: 204,
      body: null,
    });

    globalThis.fetch = vi.fn().mockResolvedValue({
      status: 200,
      ok: true,
      text: async () => "{bad",
    }) as typeof fetch;
    await expect(apiGet("https://api.example.com", "/v1/health")).resolves.toEqual({
      status: 200,
      body: null,
    });
  });

  it("posts and unwraps data envelopes", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      status: 201,
      ok: true,
      text: async () => JSON.stringify({ data: { subscribed: true } }),
    }) as typeof fetch;

    await expect(apiPost("/v1/newsletter", { email: "a@b.com" })).resolves.toEqual({
      ok: true,
      data: { subscribed: true },
    });
  });

  it("returns null from apiPost when API is unset", async () => {
    vi.stubEnv("API_URL", "");
    await expect(apiPost("/v1/newsletter", {})).resolves.toBeNull();
  });

  it("maps failed posts and transport errors", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      status: 422,
      ok: false,
      text: async () => JSON.stringify({ detail: "Invalid email" }),
    }) as typeof fetch;

    const failed = await apiPost("/v1/newsletter", {});
    expect(failed).toEqual({
      ok: false,
      status: 422,
      body: { detail: "Invalid email" },
    });
    if (!failed || failed.ok) throw new Error("expected failed post");
    expect(formatApiError(failed)).toBe("Invalid email");

    globalThis.fetch = vi.fn().mockRejectedValue(new Error("offline")) as typeof fetch;
    const offline = await apiPost("/v1/newsletter", {});
    expect(offline).toEqual({ ok: false, status: 0, body: null });
    if (!offline || offline.ok) throw new Error("expected offline post");
    expect(formatApiError(offline)).toMatch(/could not be sent/i);
  });

  it("formats FastAPI detail arrays and nested error bodies", () => {
    expect(
      formatApiError({
        ok: false,
        status: 422,
        body: { detail: [{ msg: "too short" }, { msg: "required" }] },
      }),
    ).toBe("too short required");

    expect(
      formatApiError({
        ok: false,
        status: 400,
        body: {
          error: {
            message: "Bad",
            details: [{ issue: "name" }, { issue: "email" }],
          },
        },
      }),
    ).toBe("name email");

    expect(
      formatApiError({
        ok: false,
        status: 400,
        body: { error: { message: "Only message" } },
      }),
    ).toBe("Only message");

    expect(formatApiError({ ok: false, status: 409, body: null })).toMatch(/capacity/i);
    expect(formatApiError({ ok: false, status: 429, body: null })).toMatch(/wait/i);
    expect(
      formatApiError({ ok: false, status: 500, body: { message: "Boom" } }),
    ).toBe("Boom");
    expect(formatApiError({ ok: false, status: 500, body: null })).toMatch(/went wrong/i);
  });
});
