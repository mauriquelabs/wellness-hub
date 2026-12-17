# Greystones & Beyond

Public site for Greystones & Beyond. See `AGENTS.md` for product scope and conventions. The B1–B3 API contract is [`docs/openapi.yaml`](docs/openapi.yaml); domain notes are in [`docs/backend/spec.md`](docs/backend/spec.md).

`/magazine` hosts the Flipsnack flipbook reader (Issues 1–3 wired from the live Wix magazine page; Issue 4 awaits the client embed). Edition config lives in [`src/content/magazine.ts`](src/content/magazine.ts).

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Catalogue pages read `API_URL` on the server (see `.env.example`). When it is unset, the site keeps the static copy in `src/content`.

## Deploy

Hosted on [Vercel](https://vercel.com/hello-2804s-projects/wellness-hub) (project `wellness-hub`, production branch `main`).

- Production: [wellness-hub-alpha-six.vercel.app](https://wellness-hub-alpha-six.vercel.app)
- Every pull request gets a Preview Deployment URL from the Vercel GitHub integration (commented on the PR). No extra GitHub Actions deploy step is required.

`API_URL` is set in the Vercel project for Preview and Production (currently the staging Fly API).

## API

Base URLs (all routes under `/v1`):

| Environment | Origin |
| --- | --- |
| Staging | `https://greystones-api-staging.fly.dev` |
| Local | `http://localhost:8000` (typical uvicorn) |

Smoke check: `GET /v1/health` → `{"status":"ok","db":"connected"}`.

Prefer generating types from the contract:

```bash
npx openapi-typescript docs/openapi.yaml -o src/lib/api/schema.d.ts
```

### Against staging

```bash
cp .env.example .env.local
# API_URL=https://greystones-api-staging.fly.dev
npm run dev
```

### Against a local mock

```bash
npx @stoplight/prism-cli mock docs/openapi.yaml -p 4010
```

Set `API_URL=http://localhost:4010` and restart `npm run dev`. Prism serves the OpenAPI path keys at the listen origin (`/v1/events`). A trailing `/v1` on `API_URL` is stripped if present.

`/book`, `/shop`, and `/gift-card` remain stubs. Admin, login, and `/v1/me` are not wired into the public site.
