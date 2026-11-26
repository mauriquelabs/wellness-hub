import { cacheLife } from "next/cache";
import { apiGet, getApiUrl, type QueryValue } from "./client";
import type {
  ArticleDetail,
  ArticleSummary,
  Category,
  CursorMeta,
  EventDetail,
  EventSummary,
  ListingDetail,
  ListingSummary,
  ListResult,
  Partner,
  Plan,
  ResourceResult,
} from "./types";

export type EventListQuery = {
  from?: string;
  to?: string;
  membership_offer?: boolean;
  cursor?: string;
  limit?: number;
};

export type ListingListQuery = {
  kind?: "practitioner" | "business";
  category?: string;
  featured?: boolean;
  cursor?: string;
  limit?: number;
};

export type ArticleListQuery = {
  tag?: string;
  cursor?: string;
  limit?: number;
};

type Envelope<T> = { data: T; meta?: CursorMeta };

async function listResource<T>(
  apiUrl: string,
  path: string,
  query?: Record<string, QueryValue>,
): Promise<ListResult<T>> {
  if (!apiUrl) {
    return { status: "unavailable" };
  }

  const result = await apiGet<Envelope<T[]>>(path, query, apiUrl);
  if (!result || result.status < 200 || result.status >= 300) {
    return { status: "unavailable" };
  }

  const payload = result.payload;
  if (!payload || !Array.isArray(payload.data)) {
    return { status: "unavailable" };
  }

  return { status: "ok", data: payload.data, meta: payload.meta };
}

async function getResource<T>(
  apiUrl: string,
  path: string,
): Promise<ResourceResult<T>> {
  if (!apiUrl) {
    return { status: "unavailable" };
  }

  const result = await apiGet<Envelope<T>>(path, undefined, apiUrl);
  if (!result) {
    return { status: "unavailable" };
  }
  if (result.status === 404) {
    return { status: "not_found" };
  }
  if (result.status < 200 || result.status >= 300) {
    return { status: "unavailable" };
  }
  if (!result.payload || typeof result.payload !== "object" || !("data" in result.payload)) {
    return { status: "unavailable" };
  }
  return { status: "ok", data: result.payload.data };
}

function apiUrlArg(): string {
  return getApiUrl() ?? "";
}

export async function listEvents(
  query: EventListQuery = {},
): Promise<ListResult<EventSummary>> {
  return listEventsCached(apiUrlArg(), query);
}

async function listEventsCached(
  apiUrl: string,
  query: EventListQuery,
): Promise<ListResult<EventSummary>> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return listResource<EventSummary>(apiUrl, "/events", query);
}

export async function listUpcomingEvents(
  limit = 4,
): Promise<ListResult<EventSummary>> {
  return listUpcomingEventsCached(apiUrlArg(), limit);
}

async function listUpcomingEventsCached(
  apiUrl: string,
  limit: number,
): Promise<ListResult<EventSummary>> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  const from = new Date();
  from.setUTCMinutes(0, 0, 0);
  return listResource<EventSummary>(apiUrl, "/events", {
    from: from.toISOString(),
    limit,
  });
}

export async function getEvent(
  slug: string,
): Promise<ResourceResult<EventDetail>> {
  return getEventCached(apiUrlArg(), slug);
}

async function getEventCached(
  apiUrl: string,
  slug: string,
): Promise<ResourceResult<EventDetail>> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return getResource<EventDetail>(apiUrl, `/events/${slug}`);
}

export async function listCategories(
  kind?: Category["kind"],
): Promise<ListResult<Category>> {
  return listCategoriesCached(apiUrlArg(), kind ?? "");
}

async function listCategoriesCached(
  apiUrl: string,
  kind: string,
): Promise<ListResult<Category>> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return listResource<Category>(
    apiUrl,
    "/categories",
    kind ? { kind } : undefined,
  );
}

export async function listListings(
  query: ListingListQuery = {},
): Promise<ListResult<ListingSummary>> {
  return listListingsCached(apiUrlArg(), query);
}

async function listListingsCached(
  apiUrl: string,
  query: ListingListQuery,
): Promise<ListResult<ListingSummary>> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return listResource<ListingSummary>(apiUrl, "/listings", query);
}

export async function getListing(
  slug: string,
): Promise<ResourceResult<ListingDetail>> {
  return getListingCached(apiUrlArg(), slug);
}

async function getListingCached(
  apiUrl: string,
  slug: string,
): Promise<ResourceResult<ListingDetail>> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return getResource<ListingDetail>(apiUrl, `/listings/${slug}`);
}

export async function listPlans(): Promise<ListResult<Plan>> {
  return listPlansCached(apiUrlArg());
}

async function listPlansCached(apiUrl: string): Promise<ListResult<Plan>> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return listResource<Plan>(apiUrl, "/plans");
}

export async function listArticles(
  query: ArticleListQuery = {},
): Promise<ListResult<ArticleSummary>> {
  return listArticlesCached(apiUrlArg(), query);
}

async function listArticlesCached(
  apiUrl: string,
  query: ArticleListQuery,
): Promise<ListResult<ArticleSummary>> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return listResource<ArticleSummary>(apiUrl, "/articles", query);
}

export async function getArticle(
  slug: string,
): Promise<ResourceResult<ArticleDetail>> {
  return getArticleCached(apiUrlArg(), slug);
}

async function getArticleCached(
  apiUrl: string,
  slug: string,
): Promise<ResourceResult<ArticleDetail>> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return getResource<ArticleDetail>(apiUrl, `/articles/${slug}`);
}

export async function listPartners(): Promise<ListResult<Partner>> {
  return listPartnersCached(apiUrlArg());
}

async function listPartnersCached(apiUrl: string): Promise<ListResult<Partner>> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });
  return listResource<Partner>(apiUrl, "/partners");
}
