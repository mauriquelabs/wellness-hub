import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./client", () => ({
  apiGet: vi.fn(),
  getApiUrl: vi.fn(),
}));

import { apiGet, getApiUrl } from "./client";
import {
  getArticle,
  getEvent,
  getListing,
  listArticles,
  listCategories,
  listEvents,
  listListings,
  listPartners,
  listPlans,
  listUpcomingEvents,
} from "./catalogue";

const apiGetMock = vi.mocked(apiGet);
const getApiUrlMock = vi.mocked(getApiUrl);

describe("catalogue", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getApiUrlMock.mockReturnValue("https://api.example.com");
  });

  it("returns null/unavailable when API URL is missing", async () => {
    getApiUrlMock.mockReturnValue(null);
    await expect(listEvents()).resolves.toBeNull();
    await expect(listUpcomingEvents()).resolves.toBeNull();
    await expect(listCategories()).resolves.toBeNull();
    await expect(listListings()).resolves.toBeNull();
    await expect(listPlans()).resolves.toBeNull();
    await expect(listArticles()).resolves.toBeNull();
    await expect(listPartners()).resolves.toBeNull();
    await expect(getEvent("x")).resolves.toEqual({ status: "unavailable" });
    await expect(getListing("x")).resolves.toEqual({ status: "unavailable" });
    await expect(getArticle("x")).resolves.toEqual({ status: "unavailable" });
  });

  it("lists cursor pages and arrays", async () => {
    apiGetMock.mockResolvedValue({
      status: 200,
      body: { data: [{ id: "1" }], meta: { next_cursor: null, has_more: false } },
    });
    await expect(listEvents({ limit: 5 })).resolves.toEqual({
      data: [{ id: "1" }],
      meta: { next_cursor: null, has_more: false },
    });

    apiGetMock.mockResolvedValue({
      status: 200,
      body: { data: [{ id: "p1" }] },
    });
    await expect(listPartners()).resolves.toEqual([{ id: "p1" }]);
    await expect(listPlans()).resolves.toEqual([{ id: "p1" }]);
    await expect(listCategories("practice")).resolves.toEqual([{ id: "p1" }]);
  });

  it("rejects bad envelopes and failed statuses", async () => {
    apiGetMock.mockResolvedValueOnce(null);
    await expect(listEvents()).resolves.toBeNull();

    apiGetMock.mockResolvedValueOnce({ status: 500, body: {} });
    await expect(listListings()).resolves.toBeNull();

    apiGetMock.mockResolvedValueOnce({ status: 200, body: { data: "nope" } });
    await expect(listArticles()).resolves.toBeNull();

    apiGetMock.mockResolvedValueOnce({
      status: 200,
      body: { data: [], meta: "bad" },
    });
    await expect(listEvents()).resolves.toBeNull();
  });

  it("maps resource statuses", async () => {
    apiGetMock.mockResolvedValueOnce(null);
    await expect(getEvent("x")).resolves.toEqual({ status: "unavailable" });

    apiGetMock.mockResolvedValueOnce({ status: 404, body: null });
    await expect(getListing("x")).resolves.toEqual({ status: "not_found" });

    apiGetMock.mockResolvedValueOnce({ status: 500, body: null });
    await expect(getArticle("x")).resolves.toEqual({ status: "unavailable" });

    apiGetMock.mockResolvedValueOnce({ status: 200, body: { hello: true } });
    await expect(getEvent("x")).resolves.toEqual({ status: "unavailable" });

    apiGetMock.mockResolvedValueOnce({
      status: 200,
      body: { data: { id: "evt-1" } },
    });
    await expect(getEvent("ok")).resolves.toEqual({
      status: "ok",
      data: { id: "evt-1" },
    });
  });

  it("lists upcoming events with from timestamp", async () => {
    apiGetMock.mockResolvedValue({
      status: 200,
      body: { data: [], meta: { next_cursor: null, has_more: false } },
    });
    await expect(listUpcomingEvents(3)).resolves.toMatchObject({ data: [] });
    expect(apiGetMock).toHaveBeenCalledWith(
      "https://api.example.com",
      "/v1/events",
      expect.objectContaining({ limit: 3, from: expect.any(String) }),
    );
  });
});
