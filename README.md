# Greystones & Beyond

Public site for Greystones & Beyond. See `AGENTS.md` for product scope and conventions.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The public B1–B3 contract is `docs/openapi.yaml`. With `API_URL` unset, catalogue pages keep their static content. To point the site at a local mock:

```bash
npx @stoplight/prism-cli mock docs/openapi.yaml -p 4010
npx openapi-typescript docs/openapi.yaml -o src/lib/api/schema.d.ts
```

Copy `.env.example` to `.env.local` (`API_URL=http://localhost:4010`) and restart `npm run dev`. Prism serves the OpenAPI paths at the host root; production `API_URL` should include `/v1`.
