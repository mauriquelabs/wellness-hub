import type { ApiWriteResult, ErrorResponse } from "./types";

type QueryValue = string | number | boolean | undefined | null;

export function getApiUrl(): string | null {
  const value = process.env.API_URL?.trim();
  if (!value) return null;
  return value.replace(/\/$/, "");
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

function isErrorResponse(value: unknown): value is ErrorResponse {
  if (!value || typeof value !== "object" || !("error" in value)) return false;
  const error = (value as ErrorResponse).error;
  return Boolean(
    error &&
      typeof error === "object" &&
      typeof error.code === "string" &&
      typeof error.message === "string",
  );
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
): Promise<{ status: number; body: unknown } | null> {
  try {
    const response = await fetch(buildUrl(baseUrl, path, query), {
      method: "GET",
      headers: { Accept: "application/json" },
    });
    const body = await parseJson(response);
    return { status: response.status, body };
  } catch {
    return null;
  }
}

export async function apiPost<T>(
  path: string,
  payload: unknown,
  headers?: Record<string, string>,
): Promise<ApiWriteResult<T> | null> {
  const baseUrl = getApiUrl();
  if (!baseUrl) return null;

  try {
    const response = await fetch(buildUrl(baseUrl, path), {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...headers,
      },
      body: JSON.stringify(payload),
    });
    const body = await parseJson(response);

    if (response.ok) {
      const data =
        body && typeof body === "object" && "data" in body
          ? (body as { data: T }).data
          : (body as T);
      return { ok: true, data };
    }

    return {
      ok: false,
      status: response.status,
      error: isErrorResponse(body) ? body : null,
    };
  } catch {
    return {
      ok: false,
      status: 0,
      error: null,
    };
  }
}

export function formatApiError(
  result: Extract<ApiWriteResult<unknown>, { ok: false }>,
): string {
  if (result.error?.error.details?.length) {
    return result.error.error.details
      .map((detail) => detail.issue)
      .join(" ");
  }
  if (result.error?.error.message) return result.error.error.message;
  if (result.status === 0) return "The request could not be sent. Try again shortly.";
  return "Something went wrong. Try again shortly.";
}
