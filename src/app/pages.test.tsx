import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  articleRead,
  businessListing,
  categoryRead,
  eventRead,
  listingRead,
  paidEvent,
  planRead,
} from "@/test/fixtures";

vi.mock("@/lib/api/catalogue", () => ({
  listUpcomingEvents: vi.fn(),
  listEvents: vi.fn(),
  getEvent: vi.fn(),
  listCategories: vi.fn(),
  listListings: vi.fn(),
  getListing: vi.fn(),
  listArticles: vi.fn(),
  getArticle: vi.fn(),
  listPlans: vi.fn(),
}));

vi.mock("@/components/contact/ContactForm", () => ({
  ContactForm: () => <div>Contact form</div>,
}));

vi.mock("@/components/events/RegistrationForm", () => ({
  RegistrationForm: () => <div>Registration form</div>,
}));

vi.mock("@/components/home/NewsletterForm", () => ({
  NewsletterForm: () => <div>Newsletter form</div>,
}));

import * as catalogue from "@/lib/api/catalogue";
import Home, { EventGrid, UpcomingEvents } from "./page";
import EventsPage, { EventsResults } from "./events/page";
import EventDetailPage, {
  EventDetail,
  generateMetadata as eventMeta,
} from "./events/[slug]/page";
import DirectoryPage, { DirectoryResults } from "./directory/page";
import ListingDetailPage, {
  ListingDetail,
  generateMetadata as listingMeta,
} from "./directory/[slug]/page";
import MagazinePage from "./magazine/page";
import MagazineIssuePage, {
  generateMetadata as issueMeta,
  generateStaticParams as issueStaticParams,
} from "./magazine/issues/[slug]/page";
import ArticleDetailPage, {
  ArticleDetail,
  generateMetadata as articleMeta,
} from "./magazine/[slug]/page";
import PassPage, { PassResults } from "./pass/page";
import ContactPage from "./contact/page";
import BookPage from "./book/page";
import ShopPage from "./shop/page";
import GiftCardPage from "./gift-card/page";
import NotFound from "./not-found";
import RootLayout from "./layout";

const mocked = vi.mocked(catalogue);

describe("pages", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it("home shell and catalogue sections", async () => {
    render(<Home />);
    expect(screen.getByText("Newsletter form")).toBeInTheDocument();
    expect(screen.getByAltText("Shop Local Love Local")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "OUR THREE COMMUNITY PILLARS" }),
    ).toBeInTheDocument();
    const way = screen.getByRole("link", { name: /THE GREYSTONES WAY/ });
    expect(way).toHaveAttribute(
      "href",
      "https://www.thewellnesshubireland.com/_files/ugd/e633ea_cb3dc92609ed45e3aa58097154fecba0.pdf",
    );
    expect(way).toHaveAttribute("target", "_blank");
    expect(
      screen.getByRole("link", { name: /GREYSTONES & BEYOND MAGAZINE/ }),
    ).toHaveAttribute("href", "/magazine");
    expect(screen.getByRole("link", { name: /THE WELLNESS HUB/ })).toHaveAttribute(
      "href",
      "/book",
    );

    mocked.listUpcomingEvents.mockResolvedValue(null);
    render(await UpcomingEvents());
    expect(screen.getByText(/No upcoming events/i)).toBeInTheDocument();
    cleanup();

    mocked.listUpcomingEvents.mockResolvedValue({
      data: [eventRead],
      meta: { next_cursor: null, has_more: false },
    });
    render(await UpcomingEvents());
    expect(screen.getByRole("link", { name: "Festive Pilates" })).toBeInTheDocument();
    expect(screen.getByAltText("Cover")).toBeInTheDocument();
    cleanup();

    render(<EventGrid events={[]} />);
    expect(screen.getByText(/No upcoming events/i)).toBeInTheDocument();
    cleanup();

    render(
      <EventGrid
        events={[
          {
            title: "Sea Swim",
            date: "Sat, Dec 12",
            place: "Shoreline Studio",
            action: "RSVP",
            href: "/events/sea-swim",
            image: { src: "/swim.jpg", alt: "Sea swim" },
          },
          {
            title: "Reformer Pilates",
            date: "Fri, Feb 12",
            place: "Repower Pilates",
            action: "Buy Tickets",
            href: "/events/pilates",
            image: { src: "/pilates.jpg", alt: "Reformer" },
            badge: "Membership Offer",
          },
        ]}
      />,
    );
    const rows = screen.getAllByRole("article");
    expect(rows[0]?.className).not.toMatch(/reverse/);
    expect(rows[1]?.className).toMatch(/reverse/);
    expect(rows[0]?.querySelector("img")).toHaveAttribute("alt", "Sea swim");
    expect(screen.getByText("Sat, Dec 12 | Shoreline Studio")).toBeInTheDocument();
    cleanup();

    mocked.listUpcomingEvents.mockResolvedValue({
      data: [],
      meta: { next_cursor: null, has_more: false },
    });
    render(await UpcomingEvents());
    expect(screen.getByText(/No upcoming events/i)).toBeInTheDocument();
  });

  it("events list branches", async () => {
    mocked.listEvents.mockResolvedValueOnce(null);
    render(await EventsResults({ searchParams: Promise.resolve({}) }));
    expect(screen.getByText("Coming next")).toBeInTheDocument();
    cleanup();

    mocked.listEvents.mockResolvedValueOnce({
      data: [],
      meta: { next_cursor: null, has_more: false },
    });
    render(await EventsResults({ searchParams: Promise.resolve({}) }));
    expect(screen.getByText(/No published events/i)).toBeInTheDocument();
    cleanup();

    mocked.listEvents.mockResolvedValueOnce({
      data: [eventRead],
      meta: { next_cursor: "c2", has_more: true },
    });
    render(await EventsResults({ searchParams: Promise.resolve({ cursor: "c1" }) }));
    expect(screen.getByRole("link", { name: "More" })).toHaveAttribute(
      "href",
      "/events?cursor=c2",
    );
    expect(screen.getByRole("link", { name: "Festive Pilates" })).toBeInTheDocument();
    expect(screen.getByAltText("Cover")).toBeInTheDocument();
    expect(screen.getByText(/The Hub/)).toBeInTheDocument();
    cleanup();
    render(<EventsPage params={Promise.resolve({})} searchParams={Promise.resolve({})} />);
  });

  it("event detail branches", async () => {
    mocked.getEvent.mockResolvedValueOnce({ status: "unavailable" });
    await expect(
      eventMeta({
        params: Promise.resolve({ slug: "x" }),
        searchParams: Promise.resolve({}),
      }),
    ).resolves.toEqual({ title: expect.any(String) });

    mocked.getEvent.mockResolvedValueOnce({ status: "ok", data: paidEvent });
    await expect(
      eventMeta({
        params: Promise.resolve({ slug: "ticketed-night" }),
        searchParams: Promise.resolve({}),
      }),
    ).resolves.toMatchObject({ title: "Ticketed Night" });

    mocked.getEvent.mockResolvedValueOnce({ status: "not_found" });
    await expect(
      EventDetail({ params: Promise.resolve({ slug: "missing" }) }),
    ).rejects.toThrow("NEXT_NOT_FOUND");

    mocked.getEvent.mockResolvedValueOnce({ status: "unavailable" });
    render(await EventDetail({ params: Promise.resolve({ slug: "down" }) }));
    expect(screen.getByText(/Temporarily unavailable/i)).toBeInTheDocument();
    cleanup();

    mocked.getEvent.mockResolvedValueOnce({ status: "ok", data: paidEvent });
    render(await EventDetail({ params: Promise.resolve({ slug: "ticketed-night" }) }));
    expect(screen.getByRole("heading", { name: "Ticketed Night" })).toBeInTheDocument();
    expect(screen.getByText("Registration form")).toBeInTheDocument();
    cleanup();

    mocked.getEvent.mockResolvedValueOnce({
      status: "ok",
      data: {
        ...eventRead,
        venue: null,
        cover_image: null,
        ends_at: null,
        spots_remaining: 0,
        ticket_types: undefined,
      },
    });
    render(await EventDetail({ params: Promise.resolve({ slug: "festive-pilates" }) }));
    expect(screen.getByText("Sold out")).toBeInTheDocument();
    cleanup();

    render(
      <EventDetailPage
        params={Promise.resolve({ slug: "festive-pilates" })}
        searchParams={Promise.resolve({})}
      />,
    );
  });

  it("directory branches", async () => {
    mocked.listCategories.mockResolvedValue(null);
    mocked.listListings.mockResolvedValueOnce(null);
    render(await DirectoryResults({ searchParams: Promise.resolve({}) }));
    expect(screen.getByText("Coming next")).toBeInTheDocument();
    cleanup();

    mocked.listCategories.mockResolvedValue([categoryRead]);
    mocked.listListings.mockResolvedValueOnce({
      data: [],
      meta: { next_cursor: null, has_more: false },
    });
    render(
      await DirectoryResults({
        searchParams: Promise.resolve({ kind: ["nope"] }),
      }),
    );
    expect(screen.getByText(/No listings match/i)).toBeInTheDocument();
    cleanup();

    mocked.listListings.mockResolvedValueOnce({
      data: [listingRead, businessListing],
      meta: { next_cursor: "n1", has_more: true },
    });
    render(
      await DirectoryResults({
        searchParams: Promise.resolve({
          kind: "business",
          category: "movement",
          cursor: "c0",
        }),
      }),
    );
    expect(screen.getByText("Sea Yoga")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "More" })).toHaveAttribute(
      "href",
      expect.stringContaining("cursor=n1"),
    );
    cleanup();
    render(
      <DirectoryPage params={Promise.resolve({})} searchParams={Promise.resolve({})} />,
    );
  });

  it("listing detail branches", async () => {
    mocked.getListing.mockResolvedValueOnce({ status: "unavailable" });
    await expect(
      listingMeta({
        params: Promise.resolve({ slug: "x" }),
        searchParams: Promise.resolve({}),
      }),
    ).resolves.toEqual({ title: expect.any(String) });

    mocked.getListing.mockResolvedValueOnce({ status: "ok", data: listingRead });
    await expect(
      listingMeta({
        params: Promise.resolve({ slug: "sea-yoga" }),
        searchParams: Promise.resolve({}),
      }),
    ).resolves.toMatchObject({ title: "Sea Yoga" });

    mocked.getListing.mockResolvedValueOnce({ status: "not_found" });
    await expect(
      ListingDetail({ params: Promise.resolve({ slug: "missing" }) }),
    ).rejects.toThrow("NEXT_NOT_FOUND");

    mocked.getListing.mockResolvedValueOnce({ status: "unavailable" });
    render(await ListingDetail({ params: Promise.resolve({ slug: "down" }) }));
    expect(screen.getByText(/Temporarily unavailable/i)).toBeInTheDocument();
    cleanup();

    mocked.getListing.mockResolvedValueOnce({ status: "ok", data: listingRead });
    render(await ListingDetail({ params: Promise.resolve({ slug: "sea-yoga" }) }));
    expect(screen.getByRole("heading", { name: "Sea Yoga" })).toBeInTheDocument();
    cleanup();

    mocked.getListing.mockResolvedValueOnce({
      status: "ok",
      data: {
        ...businessListing,
        categories: [categoryRead],
        media: [
          { ...listingRead.media![0], kind: "image" },
          {
            id: "file-1",
            url: "https://cdn.example.com/a.pdf",
            alt: "PDF",
            width: null,
            height: null,
            kind: "file",
            created_at: "2026-01-01T00:00:00.000Z",
            updated_at: "2026-01-01T00:00:00.000Z",
          },
        ],
      },
    });
    render(await ListingDetail({ params: Promise.resolve({ slug: "harbour-cafe" }) }));
    expect(screen.getByText(/Business/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "PDF" })).toBeInTheDocument();
    cleanup();

    render(
      <ListingDetailPage
        params={Promise.resolve({ slug: "sea-yoga" })}
        searchParams={Promise.resolve({})}
      />,
    );
  });

  it("magazine flipbook and article branches", async () => {
    render(<MagazinePage />);
    expect(screen.getByRole("heading", { name: "Our Magazine" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Issue 4" })).toBeInTheDocument();
    expect(screen.getByText(/Flipbook coming soon/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Past editions" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Issue 3/i })).toHaveAttribute(
      "href",
      "/magazine/issues/issue-3",
    );
    cleanup();

    expect(issueStaticParams()).toEqual(
      expect.arrayContaining([{ slug: "issue-4" }, { slug: "issue-1" }]),
    );

    await expect(
      issueMeta({
        params: Promise.resolve({ slug: "issue-3" }),
        searchParams: Promise.resolve({}),
      }),
    ).resolves.toMatchObject({ title: expect.stringContaining("Issue 3") });

    await expect(
      issueMeta({
        params: Promise.resolve({ slug: "missing" }),
        searchParams: Promise.resolve({}),
      }),
    ).resolves.toEqual({ title: expect.any(String) });

    render(
      await MagazineIssuePage({
        params: Promise.resolve({ slug: "issue-2" }),
        searchParams: Promise.resolve({}),
      }),
    );
    expect(screen.getByRole("heading", { name: "Issue 2" })).toBeInTheDocument();
    expect(screen.getByTitle(/Issue 2/i)).toHaveAttribute(
      "src",
      expect.stringContaining("player.flipsnack.com"),
    );
    cleanup();

    await expect(
      MagazineIssuePage({
        params: Promise.resolve({ slug: "missing" }),
        searchParams: Promise.resolve({}),
      }),
    ).rejects.toThrow("NEXT_NOT_FOUND");

    mocked.getArticle.mockResolvedValueOnce({ status: "unavailable" });
    await expect(
      articleMeta({
        params: Promise.resolve({ slug: "x" }),
        searchParams: Promise.resolve({}),
      }),
    ).resolves.toEqual({ title: expect.any(String) });

    mocked.getArticle.mockResolvedValueOnce({ status: "ok", data: articleRead });
    await expect(
      articleMeta({
        params: Promise.resolve({ slug: "winter-walks" }),
        searchParams: Promise.resolve({}),
      }),
    ).resolves.toEqual({
      title: "Winter Walks SEO",
      description: "SEO description",
    });

    mocked.getArticle.mockResolvedValueOnce({ status: "not_found" });
    await expect(
      ArticleDetail({ params: Promise.resolve({ slug: "missing" }) }),
    ).rejects.toThrow("NEXT_NOT_FOUND");

    mocked.getArticle.mockResolvedValueOnce({ status: "unavailable" });
    render(await ArticleDetail({ params: Promise.resolve({ slug: "down" }) }));
    expect(screen.getByText(/Temporarily unavailable/i)).toBeInTheDocument();
    cleanup();

    mocked.getArticle.mockResolvedValueOnce({ status: "ok", data: articleRead });
    render(await ArticleDetail({ params: Promise.resolve({ slug: "winter-walks" }) }));
    expect(screen.getByRole("heading", { name: "Winter Walks" })).toBeInTheDocument();
    cleanup();

    mocked.getArticle.mockResolvedValueOnce({
      status: "ok",
      data: {
        ...articleRead,
        seo_title: null,
        seo_description: null,
        cover_image: null,
        published_at: null,
        tags: [],
      },
    });
    await expect(
      articleMeta({
        params: Promise.resolve({ slug: "winter-walks" }),
        searchParams: Promise.resolve({}),
      }),
    ).resolves.toEqual({
      title: "Winter Walks",
      description: "Routes for cold mornings",
    });
    mocked.getArticle.mockResolvedValueOnce({
      status: "ok",
      data: {
        ...articleRead,
        cover_image: null,
        published_at: null,
        tags: [],
      },
    });
    render(await ArticleDetail({ params: Promise.resolve({ slug: "winter-walks" }) }));
    cleanup();

    render(
      <ArticleDetailPage
        params={Promise.resolve({ slug: "winter-walks" })}
        searchParams={Promise.resolve({})}
      />,
    );
  });

  it("pass page branches", async () => {
    mocked.listPlans.mockResolvedValueOnce(null);
    render(await PassResults());
    expect(screen.getByText("Coming next")).toBeInTheDocument();
    cleanup();

    mocked.listPlans.mockResolvedValueOnce([]);
    render(await PassResults());
    expect(screen.getByText(/No membership plans/i)).toBeInTheDocument();
    cleanup();

    mocked.listPlans.mockResolvedValueOnce([planRead]);
    render(await PassResults());
    expect(screen.getByRole("heading", { name: "Annual Pass" })).toBeInTheDocument();
    cleanup();
    render(<PassPage />);
  });

  it("renders stub and contact pages plus layout shell", () => {
    render(<BookPage />);
    render(<ShopPage />);
    render(<GiftCardPage />);
    render(<ContactPage />);
    render(<NotFound />);
    render(
      <RootLayout params={Promise.resolve({})}>
        <div>Child</div>
      </RootLayout>,
    );

    expect(screen.getByText("Contact form")).toBeInTheDocument();
    expect(screen.getByText("This page is not here")).toBeInTheDocument();
    expect(screen.getByText("Child")).toBeInTheDocument();
  });
});
