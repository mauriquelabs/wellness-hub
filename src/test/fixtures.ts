import type {
  ArticleRead,
  CategoryRead,
  EventRead,
  ListingRead,
  MediaRead,
  PartnerRead,
  PlanRead,
  TicketTypeRead,
} from "@/lib/api/types";

const stamp = "2026-01-01T00:00:00.000Z";

export const media: MediaRead = {
  id: "media-1",
  url: "https://cdn.example.com/cover.jpg",
  alt: "Cover",
  width: 800,
  height: 600,
  kind: "image",
  created_at: stamp,
  updated_at: stamp,
};

export const eventRead: EventRead = {
  id: "evt-1",
  title: "Festive Pilates",
  slug: "festive-pilates",
  summary: "A seasonal class",
  description: "Come along and RSVP.",
  starts_at: "2026-12-12T10:00:00.000Z",
  ends_at: "2026-12-12T11:00:00.000Z",
  venue_id: "venue-1",
  venue: {
    id: "venue-1",
    name: "The Hub",
    address: "1 Main St",
    locality: "Greystones",
    created_at: stamp,
    updated_at: stamp,
  },
  cover_media_id: media.id,
  cover_image: media,
  kind: "free_rsvp",
  capacity: 20,
  spots_remaining: 12,
  membership_offer: false,
  status: "published",
  published_at: stamp,
  ticket_types: [],
  created_at: stamp,
  updated_at: stamp,
};

export const paidTickets: TicketTypeRead[] = [
  {
    id: "tt-1",
    event_id: "evt-paid",
    name: "General",
    price_cents: 2500,
    currency: "EUR",
    quantity_total: 50,
    spots_remaining: 5,
    created_at: stamp,
    updated_at: stamp,
  },
  {
    id: "tt-2",
    event_id: "evt-paid",
    name: "VIP",
    price_cents: 4000,
    currency: "EUR",
    quantity_total: null,
    spots_remaining: null,
    created_at: stamp,
    updated_at: stamp,
  },
];

export const paidEvent: EventRead = {
  ...eventRead,
  id: "evt-paid",
  slug: "ticketed-night",
  title: "Ticketed Night",
  kind: "paid_ticket",
  membership_offer: true,
  ticket_types: paidTickets,
  spots_remaining: 3,
};

export const listingRead: ListingRead = {
  id: "list-1",
  kind: "practitioner",
  user_id: null,
  name: "Sea Yoga",
  slug: "sea-yoga",
  summary: "Breath by the sea",
  description: "Full listing description.",
  phone: "+353 1 234 5678",
  email: "hello@seayoga.ie",
  website: "https://seayoga.ie",
  locality: "Greystones",
  featured: true,
  cover_media_id: media.id,
  cover_image: media,
  categories: [],
  media: [media],
  status: "published",
  published_at: stamp,
  created_at: stamp,
  updated_at: stamp,
};

export const businessListing: ListingRead = {
  ...listingRead,
  id: "list-2",
  slug: "harbour-cafe",
  name: "Harbour Cafe",
  kind: "business",
  featured: false,
  phone: null,
  email: null,
  website: null,
  cover_image: null,
  media: [],
};

export const articleRead: ArticleRead = {
  id: "art-1",
  title: "Winter Walks",
  slug: "winter-walks",
  excerpt: "Routes for cold mornings",
  body: "## Hello\n\nA story body.",
  cover_media_id: media.id,
  cover_image: media,
  author_name: "Editor",
  tags: ["outdoors"],
  seo_title: "Winter Walks SEO",
  seo_description: "SEO description",
  status: "published",
  published_at: "2026-11-01T09:00:00.000Z",
  created_at: stamp,
  updated_at: stamp,
};

export const planRead: PlanRead = {
  id: "plan-1",
  code: "wellness_pass",
  name: "Annual Pass",
  interval: "year",
  price_cents: 19900,
  currency: "EUR",
  benefit_copy: ["Member rates", "Priority booking"],
  status: "published",
  published_at: stamp,
  entitlements: [],
  created_at: stamp,
  updated_at: stamp,
};

export const partnerRead: PartnerRead = {
  id: "partner-1",
  name: "Irish Times",
  logo_media_id: "logo-1",
  logo: {
    ...media,
    id: "logo-1",
    url: "https://cdn.example.com/logo.svg",
    alt: "Irish Times",
  },
  url: "https://example.com",
  sort_order: 2,
  status: "published",
  published_at: stamp,
  created_at: stamp,
  updated_at: stamp,
};

export const categoryRead: CategoryRead = {
  id: "cat-1",
  slug: "movement",
  name: "Movement",
  kind: "practice",
  created_at: stamp,
  updated_at: stamp,
};
