# Frontend Live Coding Challenge

Next.js + Chakra UI + TypeScript boilerplate for technical interviews.

## Prerequisites

- Node.js 20.19+ (check with `node -v`)

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000/products

Other checks: `npm run lint`, `npm run typecheck`, `npm run build`.

## API

**Products API**: https://dummyjson.com/products

| Endpoint | Description |
|----------|-------------|
| `GET /products` | List all products |
| `GET /products/{id}` | Single product by ID |

**Full docs**: https://dummyjson.com/docs/products

## Routers

Both Next.js routers are available side by side. The App Router is the main one;
the Pages Router version lives under a `/pages-router` prefix because both routers
cannot serve the same URL. Pick the one you prefer:

| Router | URL | Files |
|--------|-----|-------|
| App Router (main) | http://localhost:3000/products | `src/app/products/page.tsx` (async Server Component) |
| Pages Router | http://localhost:3000/pages-router/products | `src/pages/pages-router/products/index.tsx` (data via `getServerSideProps`) |

Both use the same Chakra theme (`src/styles/theme.ts`). The App Router has its
own root layout and providers (`src/app/layout.tsx`, `src/app/providers.tsx`),
which include an Emotion cache required for SSR without hydration errors.
Delete the router you don't use if you want a single-router project.

## Tech Stack

- [Next.js 16](https://nextjs.org/docs) (Pages Router and App Router)
- [Chakra UI 3](https://chakra-ui.com/docs)
- [TypeScript 6](https://www.typescriptlang.org/docs)

## Project Structure

```
src/
├── app/            # Next.js App Router (layout, providers, /products)
├── pages/          # Next.js Pages Router (/pages-router/products)
├── components/     # React components
├── lib/            # Utilities and API functions
└── styles/         # Global styles and Chakra theme
```
