# Frontend Live Coding Challenge

Next.js + Chakra UI + TypeScript boilerplate for technical interviews.

## Prerequisites

- Node.js 20.19+ (check with `node -v`)

## Setup

```bash
npm install
npm run dev
```

Checks: `npm run lint`, `npm run typecheck`, `npm run build`.

Open http://localhost:3000

## API

**Products API**: https://dummyjson.com/products

| Endpoint | Description |
|----------|-------------|
| `GET /products` | List all products |
| `GET /products/{id}` | Single product by ID |

**Full docs**: https://dummyjson.com/docs/products

## Tech Stack

- [Next.js 16](https://nextjs.org/docs) (Pages Router)
- [Chakra UI 3](https://chakra-ui.com/docs)
- [TypeScript 6](https://www.typescriptlang.org/docs)

## Project Structure

```
src/
├── pages/          # Next.js pages
├── components/     # React components
├── lib/            # Utilities and API functions
└── styles/         # Global styles
```
