import type { ApiWriteResult } from "./types";

type QueryValue = string | number | boolean | undefined | null;

export function getApiUrl(): string | null {
  const value = process.env.API_URL?.trim();
  if (!value) return null;
  return value.replace(/\/$/, "").replace(/\/v1$/, "");
}

function buildUrl(
  baseUrl: string,
  path: string,
  query?: Record<string, QueryValue>,
): string {
  const url = new URL(path.replace(/^\//, ""), `${baseUrl}/`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null || value === "") continue;
      url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

async function parseJson(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return null;
  }
}

export async function apiGet(
  baseUrl: string,
  path: string,
  query?: Record<string, QueryValue>,
  headers?: Record<string, string>,
): Promise<{ status: number; body: unknown } | null> {
  try {
    const response = await fetch(buildUrl(baseUrl, path, query), {
      method: "GET",
      headers: { Accept: "application/json", ...headers },
      cache: "no-store",
    });
    const body = await parseJson(response);
    return { status: response.status, body };
  } catch {
    return null;
  }
}

export async function apiSend<T>(
  method: "POST" | "PATCH" | "DELETE",
  path: string,
  payload?: unknown,
  headers?: Record<string, string>,
): Promise<ApiWriteResult<T> | null> {
  const baseUrl = getApiUrl();
  if (!baseUrl) return null;

  try {
    const response = await fetch(buildUrl(baseUrl, path), {
      method,
      headers: {
        Accept: "application/json",
        ...(payload !== undefined
          ? { "Content-Type": "application/json" }
          : {}),
        ...headers,
      },
      body: payload === undefined ? undefined : JSON.stringify(payload),
      cache: "no-store",
    });
    const body = await parseJson(response);

    if (response.ok) {
      if (response.status === 204) {
        return { ok: true, data: undefined as T };
      }
      const data =
        body && typeof body === "object" && "data" in body
          ? (body as { data: T }).data
          : (body as T);
      return { ok: true, data };
    }

    return { ok: false, status: response.status, body };
  } catch {
    return { ok: false, status: 0, body: null };
  }
}

export async function apiPost<T>(
  path: string,
  payload: unknown,
  headers?: Record<string, string>,
): Promise<ApiWriteResult<T> | null> {
  return apiSend<T>("POST", path, payload, headers);
}

export async function apiPatch<T>(
  path: string,
  payload: unknown,
  headers?: Record<string, string>,
): Promise<ApiWriteResult<T> | null> {
  return apiSend<T>("PATCH", path, payload, headers);
}

export async function apiDelete(
  path: string,
  headers?: Record<string, string>,
): Promise<ApiWriteResult<null> | null> {
  return apiSend<null>("DELETE", path, undefined, headers);
}

function messageFromBody(body: unknown): string | null {
  if (!body || typeof body !== "object") return null;
  const record = body as Record<string, unknown>;

  if (typeof record.detail === "string" && record.detail) return record.detail;
  if (Array.isArray(record.detail)) {
    const messages = record.detail
      .map((item) => {
        if (item && typeof item === "object" && "msg" in item) {
          return String((item as { msg: unknown }).msg);
        }
        return typeof item === "string" ? item : "";
      })
      .filter(Boolean);
    if (messages.length) return messages.join(" ");
  }

  if (record.error && typeof record.error === "object") {
    const error = record.error as {
      message?: unknown;
      details?: { issue?: string }[];
    };
    if (error.details?.length) {
      return error.details.map((detail) => detail.issue).filter(Boolean).join(" ");
    }
    if (typeof error.message === "string" && error.message) return error.message;
  }

  if (typeof record.message === "string" && record.message) return record.message;
  return null;
}

export function formatApiError(
  result: Extract<ApiWriteResult<unknown>, { ok: false }>,
): string {
  const fromBody = messageFromBody(result.body);
  if (fromBody) return fromBody;
  if (result.status === 0) {
    return "The request could not be sent. Try again shortly.";
  }
  if (result.status === 409) return "This event has reached full capacity.";
  if (result.status === 429) return "Please wait a moment and try again.";
  return "Something went wrong. Try again shortly.";
}
