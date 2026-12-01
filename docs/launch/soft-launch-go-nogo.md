# Soft-launch go / no-go

Target: **Vercel production site + Fly staging API**, no payments / no bookings.

Date: 2026-12-01 (Europe/Dublin)

## Site polish

| Item | Status |
| --- | --- |
| Hide `/book`, `/shop`, `/gift-card` from nav | Done in [#9](https://github.com/mauriquelabs/wellness-hub/pull/9) |
| Hero primary CTA → `/events` | Done in #9 |
| Stub routes still reachable by URL | Yes (intentional) |

## API / content

| Item | Status |
| --- | --- |
| Staging health | Pass — `GET /v1/health` → `ok` / `db connected` |
| Newsletter POST | Pass — `201` subscribed |
| Enquiry POST | Pass — `201` created |
| Published events / listings / articles / plans / partners | **Blocked** — catalogues still empty pending Fly SSH seed |
| Staging seed script | Prepared as `scripts/seed_staging_soft_launch.py` in API repo (local commit; push needs API-repo write + `FLY_API_TOKEN`) |

## Ops decisions

| Item | Decision |
| --- | --- |
| SMTP | **Keep Mailpit** on staging for stakeholder soft launch (`SMTP_HOST=greystones-mailpit-staging.internal`). Real provider before public marketing cutover. |
| CORS | Staging does **not** currently echo `Access-Control-Allow-Origin` for the Vercel origin. Soft launch still works because the Next.js site uses **server** `API_URL` / server actions (not browser CORS). Still set `CORS_ORIGINS` to the Vercel domains + `http://localhost:3000` for future browser clients. |

## Production URL smoke (pre-nav merge)

`https://wellness-hub-alpha-six.vercel.app` — `/`, `/events`, `/directory`, `/magazine`, `/pass`, `/contact` all `200`. Nav on production still shows Book/Shop/Gift Card until #9 merges.

## Verdict

**No-go for content-complete soft launch** until staging catalogues are seeded via Fly.

**Go for stakeholder demo of shell + forms** once #9 is merged (nav/CTA polish): contact + newsletter write to staging; catalogues will show empty states until seed runs.

### Unblock commands (needs Fly auth)

```bash
fly secrets set --app greystones-api-staging \
  CORS_ORIGINS="https://wellness-hub-alpha-six.vercel.app,https://wellness-hub-hello-2804s-projects.vercel.app,http://localhost:3000"

fly ssh console --app greystones-api-staging \
  -C "python scripts/seed_staging_soft_launch.py"

curl -s 'https://greystones-api-staging.fly.dev/v1/events?limit=5'
curl -s 'https://greystones-api-staging.fly.dev/v1/listings?limit=5'
curl -s 'https://greystones-api-staging.fly.dev/v1/articles?limit=5'
curl -s 'https://greystones-api-staging.fly.dev/v1/plans'
curl -s 'https://greystones-api-staging.fly.dev/v1/partners'
```
