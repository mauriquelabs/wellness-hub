# Greystones & Beyond

Public site for Greystones & Beyond. See `AGENTS.md` for product scope and conventions. The B1–B3 API contract is [`docs/openapi.yaml`](docs/openapi.yaml); domain notes are in [`docs/backend/spec.md`](docs/backend/spec.md).

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Catalogue pages read `API_URL` on the server (see `.env.example`). When it is unset, the site keeps the static copy in `src/content`. To develop against the mock:

```bash
npx @stoplight/prism-cli mock docs/openapi.yaml -p 4010
npx openapi-typescript docs/openapi.yaml -o src/lib/api/schema.d.ts
```

Then set `API_URL=http://localhost:4010` and restart `npm run dev`. Prism serves the OpenAPI path keys at the listen origin (`/v1/events`). Production `API_URL` is the API origin, for example `https://api.thewellnesshubireland.com` — a trailing `/v1` is stripped if present.
