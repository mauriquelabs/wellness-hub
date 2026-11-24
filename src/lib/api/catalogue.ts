import { cacheLife } from "next/cache";
import { apiGet, getApiUrl } from "./client";
import type {
  ArticleDetail,
  ArticleSummary,
  Category,
  CategoryKind,
  CursorPage,
  EventDetail,
  EventSummary,
  ListingDetail,
  ListingKind,
  ListingSummary,
  Partner,
  Plan,
  ResourceResult,
} from "./types";

type EventsQuery = {
  from?: string;
  to?: string;
  membership_offer?: boolean;
  cursor?: string;
  limit?: number;
};

type ListingsQuery = {
  kind?: ListingKind;
  category?: string;
  featured?: boolean;
  cursor?: string;
  limit?: number;
};

type ArticlesQuery = {
  tag?: string;
  cursor?: string;
  limit?: number;
};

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

function asDataArray<T>(body: unknown): T[] | null {
  if (!body || typeof body !== "object") return null;
  const record = body as { data?: unknown };
  return Array.isArray(record.data) ? (record.data as T[]) : null;
}

function asData<T>(body: unknown): T | null {
  if (!body || typeof body !== "object" || !("data" in body)) return null;
  return (body as { data: T }).data ?? null;
}

async function readCursorPage<T>(
  baseUrl: string,
  path: string,
  query?: Record<string, string | number | boolean | undefined>,
): Promise<CursorPage<T> | null> {
  const response = await apiGet(baseUrl, path, query);
  if (!response || response.status < 200 || response.status >= 300) return null;
  return asCursorPage<T>(response.body);
}

async function readDataArray<T>(
  baseUrl: string,
  path: string,
  query?: Record<string, string | number | boolean | undefined>,
): Promise<T[] | null> {
  const response = await apiGet(baseUrl, path, query);
  if (!response || response.status < 200 || response.status >= 300) return null;
  return asDataArray<T>(response.body);
}

async function readResource<T>(
  baseUrl: string,
  path: string,
): Promise<ResourceResult<T>> {
  const response = await apiGet(baseUrl, path);
  if (!response) return { status: "unavailable" };
  if (response.status === 404) return { status: "not_found" };
  if (response.status < 200 || response.status >= 300) {
    return { status: "unavailable" };
  }
  const data = asData<T>(response.body);
  if (!data) return { status: "unavailable" };
  return { status: "ok", data };
}

async function cachedEvents(baseUrl: string, query: EventsQuery) {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return readCursorPage<EventSummary>(baseUrl, "/events", query);
}

async function cachedUpcomingEvents(baseUrl: string, limit: number) {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return readCursorPage<EventSummary>(baseUrl, "/events", {
    from: new Date().toISOString(),
    limit,
  });
}

async function cachedEvent(baseUrl: string, slug: string) {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return readResource<EventDetail>(baseUrl, `/events/${slug}`);
}

async function cachedCategories(baseUrl: string, kind?: CategoryKind) {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return readDataArray<Category>(baseUrl, "/categories", { kind });
}

async function cachedListings(baseUrl: string, query: ListingsQuery) {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return readCursorPage<ListingSummary>(baseUrl, "/listings", query);
}

async function cachedListing(baseUrl: string, slug: string) {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return readResource<ListingDetail>(baseUrl, `/listings/${slug}`);
}

async function cachedPlans(baseUrl: string) {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return readDataArray<Plan>(baseUrl, "/plans");
}

async function cachedArticles(baseUrl: string, query: ArticlesQuery) {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return readCursorPage<ArticleSummary>(baseUrl, "/articles", query);
}

async function cachedArticle(baseUrl: string, slug: string) {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return readResource<ArticleDetail>(baseUrl, `/articles/${slug}`);
}

async function cachedPartners(baseUrl: string) {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return readDataArray<Partner>(baseUrl, "/partners");
}

export async function listEvents(
  query: EventsQuery = {},
): Promise<CursorPage<EventSummary> | null> {
  const baseUrl = getApiUrl();
  if (!baseUrl) return null;
  return cachedEvents(baseUrl, query);
}

export async function listUpcomingEvents(
  limit = 4,
): Promise<CursorPage<EventSummary> | null> {
  const baseUrl = getApiUrl();
  if (!baseUrl) return null;
  return cachedUpcomingEvents(baseUrl, limit);
}

export async function getEvent(slug: string): Promise<ResourceResult<EventDetail>> {
  const baseUrl = getApiUrl();
  if (!baseUrl) return { status: "unavailable" };
  return cachedEvent(baseUrl, slug);
}

export async function listCategories(
  kind?: CategoryKind,
): Promise<Category[] | null> {
  const baseUrl = getApiUrl();
  if (!baseUrl) return null;
  return cachedCategories(baseUrl, kind);
}

export async function listListings(
  query: ListingsQuery = {},
): Promise<CursorPage<ListingSummary> | null> {
  const baseUrl = getApiUrl();
  if (!baseUrl) return null;
  return cachedListings(baseUrl, query);
}

export async function getListing(
  slug: string,
): Promise<ResourceResult<ListingDetail>> {
  const baseUrl = getApiUrl();
  if (!baseUrl) return { status: "unavailable" };
  return cachedListing(baseUrl, slug);
}

export async function listPlans(): Promise<Plan[] | null> {
  const baseUrl = getApiUrl();
  if (!baseUrl) return null;
  return cachedPlans(baseUrl);
}

export async function listArticles(
  query: ArticlesQuery = {},
): Promise<CursorPage<ArticleSummary> | null> {
  const baseUrl = getApiUrl();
  if (!baseUrl) return null;
  return cachedArticles(baseUrl, query);
}

export async function getArticle(
  slug: string,
): Promise<ResourceResult<ArticleDetail>> {
  const baseUrl = getApiUrl();
  if (!baseUrl) return { status: "unavailable" };
  return cachedArticle(baseUrl, slug);
}

export async function listPartners(): Promise<Partner[] | null> {
  const baseUrl = getApiUrl();
  if (!baseUrl) return null;
  return cachedPartners(baseUrl);
}
