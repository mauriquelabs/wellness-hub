# Greystones & Beyond — backend specification

Spec for a **separate backend project** that feeds this public site and the mobile app. It is not a module of this Next.js repo. Deploy and release it independently.

Public brand: **Greystones & Beyond**. Operating organisation: **The Wellness Hub** (Greystones, Co. Wicklow). Current live site: [thewellnesshubireland.com](https://www.thewellnesshubireland.com/). Current app: Wix mobile app (store accounts and identifiers unverified).

This document synthesises the functional audit in `docs/discovery/functional-audit/`. Treat unverified items as open, not as requirements.

---

## 1. Purpose

Replace Wix as the system of record for:

- public content and catalogues (site)
- discovery, booking, memberships, and account (app)
- operator administration (CRM, publishing, exceptions)

The backend owns data, business rules, and integrations. The site and app are clients.

## 2. Consumers

| Client | Repo / channel | Needs from the backend |
| --- | --- | --- |
| Public website | this repo (`wellness-hub`) | published catalogues, forms, later authenticated member areas if any |
| Mobile app | new or replacement app project | same catalogues plus account, bookings, memberships, history |
| Operator admin | can live in the backend project (admin UI) or a small third client | write access to all domains below |

Current site routes the API must eventually back:

| Route | Domain |
| --- | --- |
| `/` | featured events, partners, newsletter |
| `/events` | event catalogue |
| `/book` | services / experiences |
| `/pass` | membership plans |
| `/directory` | practitioners and businesses |
| `/magazine` | editorial |
| `/shop` | commerce (later) |
| `/gift-card` | commerce (later) |
| `/contact` | enquiries |

## 3. Principles

- **One tenant.** This product only. No multi-product platform, no shared packages until a second product exists.
- **Independent deployments.** Site, app, and API ship on their own cadence. Contract via versioned HTTP JSON.
- **Publish vs operate.** Public clients read published records. Drafts, PII, payments, and admin actions stay behind auth.
- **Do not rebuild Wix blindly.** Implement what the operator actually runs. Items marked *unverified* stay out of the first slice.
- **Payments and calendar are integrations**, not something to invent first.

## 4. Actors

| Actor | Who | Access |
| --- | --- | --- |
| Visitor | anonymous site/app user | published read; submit enquiry / newsletter / RSVP where allowed |
| Member | person with an active plan (resident Wellness Pass, or similar) | member rates, pass benefits once those rules are confirmed |
| Practitioner | listed professional; may hold the practitioner plan | own listing, own services/sessions, own bookings |
| Business / charity | listed organisation; may hold the business plan | own listing |
| Operator | Wellness Hub staff | publish, override, refund/credit (policy TBD), CRM |

Exact permission matrix is unverified. Implement role flags on `User`; do not hard-code a single admin email.

## 5. Bounded contexts

```mermaid
flowchart LR
  Identity --> Directory
  Identity --> Memberships
  Identity --> Bookings
  Identity --> Events
  Directory --> Bookings
  Memberships --> Bookings
  Memberships --> Events
  Content --> Site
  Events --> Site
  Directory --> Site
  Memberships --> Site
  Bookings --> App
  Memberships --> App
  Events --> App
```

| Context | First job | Audit |
| --- | --- | --- |
| Identity | people, roles, sessions | F06, F07 |
| Content | pages, magazine, media, nav, partners | F01 |
| Events | catalogue, RSVP / tickets | F02 |
| Directory | practitioners, businesses, categories | F05 |
| Catalogue & bookings | services, availability, appointments | F03 |
| Memberships | plans, subscriptions, entitlements | F04 |
| Commerce | shop SKUs, gift cards | site nav; no audit yet |
| Communications | newsletter, contact, transactional mail | F01, F07 |
| Admin / CRM | operator workflows on the same data | F07 |

---

## 6. Domain model

Fields listed are the **minimum useful schema**. Add columns when a client needs them; do not invent Wix-parity fields up front.

Ids: UUID. Timestamps: `created_at`, `updated_at` on every table. Public records: `status` (`draft` \| `published` \| `archived`) and optional `published_at`.

### 6.1 Identity

**User**

- email (unique), name, phone, password or IdP subject
- role: `visitor` is implicit; stored roles: `member`, `practitioner`, `business`, `operator`
- locale preference, marketing opt-in

**Session / refresh token** — implementation detail of the auth library.

A CRM **Contact** is the same person as `User` when they have an account. Do not split contact and user into two sources of truth. Guests (enquiry without account) can be `User` with no login, or a `Lead` row that merges on email later. Prefer **one `User` table** plus `email_verified_at` nullable.

### 6.2 Content

**Page** — marketing pages if they leave static files. Not required for v1 while the site is coded.

**Article** (magazine)

- title, slug, excerpt, body, cover media, author name, published_at, tags

**MediaAsset**

- url, alt, width, height, kind (`image` \| `video` \| `file`)

**NavigationItem** — only if nav must be CMS-editable. v1 can stay in the site repo.

**Partner**

- name, logo, url, sort_order, published

**SeoMeta** — per page/article: title, description, og image. Can be columns on Article/Page.

### 6.3 Events

**Venue**

- name, address, locality, geo optional

**Event**

- title, slug, summary, description, starts_at, ends_at
- venue_id nullable (online / TBA allowed)
- kind: `free_rsvp` \| `paid_ticket` \| `members_offer` (extend later)
- capacity nullable
- membership_offer: boolean (homepage badge today)
- status

**TicketType** (paid events)

- event_id, name, price_cents, currency (`EUR`), quantity_total nullable
- Public responses expose `spots_remaining` (nullable), not `quantity_total`

**Registration**

- event_id, user_id nullable, email, name
- ticket_type_id nullable (required when `event.kind` is `paid_ticket`)
- status: `confirmed` \| `pending_payment` \| `cancelled` \| `waitlisted` _(waitlist unverified)_
- source: `site` \| `app` \| `admin`

A B1 registration POST creates `confirmed` for `free_rsvp` and `members_offer`, or `pending_payment` for `paid_ticket`. Capacity full returns `409 CAPACITY_EXCEEDED`; the public POST does not create a waitlist row.

Unverified, **out of first slice**: recurrence rules, check-in, refunds.

### 6.4 Directory

**Category**

- name, slug, kind: `practice` \| `business` \| `both`

**Listing**

- kind: `practitioner` \| `business`
- user_id nullable (owner)
- name, slug, summary, description, phone, email, website
- category_ids
- locality (Greystones and nearby)
- featured: boolean *(unverified)*
- status, including `pending_review` if self-service is confirmed

**ListingMedia** — listing_id, media_id, sort_order.

### 6.5 Catalogue and bookings

**Service**

- listing_id or practitioner user_id
- name, description, duration_minutes, price_cents, currency
- booking_mode: `internal` \| `external_url`
- external_url nullable (today some Wix items deep-link out)

**AvailabilityRule** *(unverified in detail)*

- service_id, weekday or date, start_time, end_time, timezone `Europe/Dublin`

**Session** — a concrete bookable slot

- service_id, starts_at, ends_at, capacity (1 for appointment, N for class)
- status: `open` \| `full` \| `cancelled`

**Booking**

- session_id, user_id, email, name
- status: `confirmed` \| `cancelled` \| `rescheduled`
- price_cents, membership_rate_applied boolean
- cancellation policy snapshot (text or policy_id)

Unverified: calendar sync, course vs class vs appointment, reschedule rules. Model **Session + Booking** first; encode type differences as fields, not separate systems.

### 6.6 Memberships

Reported as-is prices; confirm before charging:

| Plan (working name) | Price | Audience |
| --- | --- | --- |
| Wellness Pass | €99 / year | residents / community |
| Practitioner | €120 / year | listed practitioners |
| Business / charity | €250 / year | listed organisations |

**Plan**

- code, name, interval (`year` until proven otherwise), price_cents, currency
- benefit copy (for `/pass`); structured entitlements below

**Entitlement**

- plan_id, code (e.g. `member_rates`, `directory_listing`, `event_offers`)
- description

**Subscription**

- user_id, plan_id
- status: `trialing` \| `active` \| `past_due` \| `cancelled` \| `expired`
- current_period_end
- payment provider ids

**Payment**

- user_id, subscription_id or booking_id or registration_id
- amount_cents, currency, provider, provider_ref, status

Unverified: auto-renew, manual comps, benefit enforcement at booking time. Store entitlements even if the first client only *displays* them.

### 6.7 Commerce (later)

**Product**, **GiftCard**, **Order** — shop and gift-card routes exist on the site. No audit. Keep out of schema until someone lists SKUs and a fulfilment path.

### 6.8 Communications

**NewsletterSubscription** — email, confirmed_at, source, unsubscribed_at.

**Enquiry**

- name, email, phone, topic (`experience` \| `business` \| `practitioner` \| `other`), body, status (`new` \| `closed`)

Transactional email: booking confirmations, RSVP, membership receipts. Provider TBD.

---

## 7. Relationships

```mermaid
erDiagram
  User ||--o{ Listing : owns
  User ||--o{ Subscription : holds
  User ||--o{ Booking : makes
  User ||--o{ Registration : makes
  Plan ||--o{ Subscription : sold_as
  Plan ||--o{ Entitlement : grants
  Listing ||--o{ Service : offers
  Service ||--o{ Session : schedules
  Session ||--o{ Booking : takes
  Venue ||--o{ Event : hosts
  Event ||--o{ TicketType : prices
  Event ||--o{ Registration : receives
  Category ||--o{ Listing : classifies
```

Rules to enforce in the API, not only in clients:

- A published **Session** cannot accept bookings beyond capacity.
- A **Registration** on a capacity-limited event behaves the same.
- Member rates apply only when `Subscription.status = active` and period has not ended.
- Listings, events, articles, partners, and services are invisible to public clients unless `published`.
- External booking: if `Service.booking_mode = external_url`, the API returns the URL and does **not** create an internal Booking.

---

## 8. HTTP API

Public B1–B3 contract: [`docs/openapi.yaml`](../openapi.yaml). Base: `/v1`. JSON. ISO-8601 timestamps in UTC; display timezone `Europe/Dublin` in clients. Amounts are integer cents (`EUR`).

Auth: `Authorization: Bearer` for members, practitioners, operators. Public GETs unauthenticated. Public GETs return published records only; there is no `published` query parameter.

Pagination: opaque `cursor` plus `limit` (1–50, default 20). List responses include `meta.next_cursor` and `meta.has_more`.

Errors: FastAPI validation uses `{ detail: [{ loc, msg, type }] }` (`HTTPValidationError`). Other failures typically use `{ detail: string }`. Clients should read `detail` (string or array of `msg`) and treat HTTP 409 as capacity exceeded.

Idempotency: `Idempotency-Key` (UUIDv4) is required on `POST /v1/events/{event_id}/registrations`. Other public POSTs in this slice do not require it.

Local Prism mock: `http://localhost:4010` (path keys include `/v1`). Production origin: `https://api.thewellnesshubireland.com`. This site’s `API_URL` is the origin; a trailing `/v1` is stripped so both forms work.

```bash
npx @stoplight/prism-cli mock docs/openapi.yaml -p 4010
npx openapi-typescript docs/openapi.yaml -o src/lib/api/schema.d.ts
```

### Public (site + app, no login) — B1–B3

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/v1/events` | query: `from`, `to`, `membership_offer`, `cursor`, `limit` |
| GET | `/v1/events/{slug}` | |
| POST | `/v1/events/{event_id}/registrations` | RSVP / ticket hold; `Idempotency-Key` required |
| GET | `/v1/categories` | query: `kind` (`practice` \| `business` \| `both`) |
| GET | `/v1/listings` | query: `kind`, `category`, `featured`, `cursor`, `limit` |
| GET | `/v1/listings/{slug}` | |
| GET | `/v1/plans` | published membership catalogue |
| GET | `/v1/articles` | query: `tag`, `cursor`, `limit` |
| GET | `/v1/articles/{slug}` | |
| GET | `/v1/partners` | homepage logos, ordered by `sort_order` |
| POST | `/v1/newsletter` | idempotent by email |
| POST | `/v1/enquiries` | contact form |

### Later slices (B4–B6, not in the public contract yet)

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/v1/services` | published; include `booking_mode` |
| GET | `/v1/sessions` | query: `service_id`, `from`, `to` |

### Authenticated member / practitioner

| Method | Path |
| --- | --- |
| POST | `/v1/auth/register` `/login` `/logout` |
| GET/PATCH | `/v1/me` |
| GET | `/v1/me/bookings` |
| POST | `/v1/sessions/{id}/bookings` |
| POST | `/v1/bookings/{id}/cancellations` |
| GET | `/v1/me/subscription` |
| POST | `/v1/plans/{id}/checkout` |
| GET/PATCH | `/v1/me/listing` |

### Operator

REST or admin UI over the same tables: CRUD for all aggregates, plus:

- publish / unpublish
- assign subscription without payment (comp)
- export contacts (GDPR)

Do not expose operator routes to the public site bundle.

### Webhooks (inbound)

`POST /v1/webhooks/{provider}` — payment provider (and later email). Verify signatures. Map to `Payment` and `Subscription` status.

---

## 9. Auth

- Email + password is enough for v1; add Apple/Google if the app stores require it.
- Roles on the user, not a separate IAM product.
- Site: mostly public. App: login for bookings and pass.
- Operator: separate cookie or session, 2FA when payments go live.

GDPR: Irish/EU personal data. Store a purpose for each email. Export and delete on request. Do not send marketing without opt-in (`NewsletterSubscription` / `User.marketing_opt_in`).

## 10. Payments

Do not build a card vault. Use one provider (Stripe or the current Wix successor — **unverified**). Map:

- Plan checkout → Subscription + Payment
- Paid event ticket → Registration + Payment
- Internal booking with a price → Booking + Payment
- Gift card (later) → Order + Payment

Currency: EUR. Amounts as integer cents.

Until the provider is chosen, implement catalogues and reservations with `price_cents` and a `pending_payment` status.

## 11. Migration from Wix

Wix remains source of truth until a cutover. For each context:

1. Export what Wix allows (CSV / API).
2. Map into the tables above; keep `wix_id` on imported rows.
3. Reconcile counts (events, listings, members, future bookings).
4. Freeze Wix writes, import delta, switch DNS / app API base URL.

High-risk: **future bookings**, **active memberships**, **passwords** (expect reset), **app store listings**.

Current app URL in this repo: `https://fitness.wix.app/mobile.apps/OR4cYO6?ref=mam` — confirm ownership before replacing.

## 12. Delivery slices

Build the backend repo so the **site can switch off hardcoded `src/content` one resource at a time**.

| Slice | Deliver | Unblocks |
| --- | --- | --- |
| **B0** | Repo, Postgres, health, operator login | everything |
| **B1** | Events + venues + public GET + admin publish | `/events`, homepage “Coming Up Next” |
| **B2** | Directory + categories + public GET | `/directory` |
| **B3** | Plans (catalogue only) + articles + partners + newsletter + enquiries | `/pass`, `/magazine`, homepage, `/contact` |
| **B4** | Services, sessions, internal booking + capacity | `/book`, app booking |
| **B5** | Subscriptions + payment provider + entitlements | paid pass, member rates |
| **B6** | App auth, `/me`, booking history | replace Wix app |
| **B7** | Shop / gift cards, waitlists, calendar sync | only when verified |

B1–B3 are enough to start feeding this site. B4–B6 are the app.

This site calls the B1–B3 contract when server-only `API_URL` is set (for example `http://localhost:4010` against Prism, or `https://api.thewellnesshubireland.com` in production). Static `src/content` remains the fallback when it is unset or a catalogue request fails.

## 13. Open decisions

Resolve these in the backend project; do not block B0–B3 on them.

- [ ] Payment provider and whether Wix Payments data can be exported
- [ ] Which bookings stay on external URLs vs first-party
- [ ] Recurring events and recurring availability
- [ ] Membership: auto-renew, grace period, what is actually enforced vs marketing copy
- [ ] Directory self-service vs operator-only publishing
- [ ] App: native vs PWA; store account ownership
- [ ] Newsletter: first-party table vs Mailchimp/Loops
- [ ] Admin UI: included in the backend repo vs Headless + this site’s future `/admin`
- [ ] Hosting (API + Postgres). Site can stay on its current host.

## 14. Suggested backend repo shape

Separate GitHub repository, e.g. `greystones-and-beyond-api`. The public B1–B3 contract lives in this site at [`docs/openapi.yaml`](../openapi.yaml). The frontend depends on the API only via server-side `API_URL` when a slice goes live.

| Environment | Base URL (`API_URL`) |
| --- | --- |
| Local Prism mock | `http://localhost:4010` (Prism binds OpenAPI path keys, including `/v1`, to the listen origin) |
| Production | `https://api.thewellnesshubireland.com` |

A boring, sufficient stack:

- HTTP API (any one framework) + Postgres
- migrations in-repo
- object storage for media
- transactional email provider
- OpenAPI checked into the backend repo as well as this site copy

Keep Wix-specific import scripts in `/scripts/wix`, not in the request path.

When `API_URL` is set, this site fetches `/v1/...` and falls back to static `src/content` if the request fails. Until then, static content stays the fallback.
