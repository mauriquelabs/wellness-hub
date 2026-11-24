import type { ErrorBody, MutationResult } from "./types";

const FETCH_TIMEOUT_MS = 8_000;

export function getApiUrl(): string | undefined {
  const value = process.env.API_URL?.trim();
  return value ? value.replace(/\/$/, "") : undefined;
}

export function isApiConfigured(): boolean {
  return Boolean(getApiUrl());
}

export type QueryValue = string | number | boolean | undefined;

function joinUrl(base: string, path: string): string {
  const prefix = path.startsWith("/") ? path : `/${path}`;
  return `${base}${prefix}`;
}

function toSearch(query?: Record<string, QueryValue>): string {
  if (!query) {
    return "";
  }

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === "") {
      continue;
    }
    params.set(key, String(value));
  }
  const serialized = params.toString();
  return serialized ? `?${serialized}` : "";
}

function readError(payload: unknown): ErrorBody | null {
  if (!payload || typeof payload !== "object" || !("error" in payload)) {
    return null;
  }

  const error = (payload as { error?: unknown }).error;
  if (!error || typeof error !== "object") {
    return null;
  }

  const record = error as Record<string, unknown>;
  if (
    typeof record.code !== "string" ||
    typeof record.message !== "string" ||
    typeof record.request_id !== "string"
  ) {
    return null;
  }

  return error as ErrorBody;
}

async function parseJson(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    return null;
  }
}

async function request(
  method: "GET" | "POST",
  path: string,
  options: {
    query?: Record<string, QueryValue>;
    body?: unknown;
    headers?: Record<string, string>;
    baseUrl?: string;
  } = {},
): Promise<{ status: number; payload: unknown } | null> {
  const base = options.baseUrl ?? getApiUrl();
  if (!base) {
    return null;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(`${joinUrl(base, path)}${toSearch(options.query)}`, {
      method,
      headers: {
        Accept: "application/json",
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
      ...(method === "POST" ? { cache: "no-store" as const } : {}),
    });
    const payload = await parseJson(response);
    return { status: response.status, payload };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function apiGet<T>(
  path: string,
  query?: Record<string, QueryValue>,
  baseUrl?: string,
): Promise<{ status: number; payload: T } | null> {
  const result = await request("GET", path, { query, baseUrl });
  if (!result) {
    return null;
  }
  return { status: result.status, payload: result.payload as T };
}

export async function apiPost<T>(
  path: string,
  body: unknown,
  headers?: Record<string, string>,
): Promise<MutationResult<T>> {
  const result = await request("POST", path, { body, headers });
  if (!result) {
    return { ok: false, status: null, error: null };
  }

  if (result.status >= 200 && result.status < 300) {
    const payload = result.payload as { data?: T } | null;
    if (!payload || typeof payload !== "object" || !("data" in payload)) {
      return { ok: false, status: result.status, error: null };
    }
    return { ok: true, data: payload.data as T };
  }

  return {
    ok: false,
    status: result.status,
    error: readError(result.payload),
  };
}
