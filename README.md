# Star Wars Archives

A Star Wars universe browser built with Next.js and the [SWAPI](https://swapi.py4e.com/) (Star Wars API). Browse characters, planets, starships, films, species, and vehicles with search, pagination, and cross-linked detail pages.

## Features

- Browse 6 resource categories: People, Planets, Starships, Films, Species, Vehicles
- Search and paginate across all categories
- Detail pages with cross-linked relationships (e.g. character → homeworld → other residents)
- Server-side data fetching with 1-hour cache revalidation
- Type-safe API client with Zod schema validation
- URL-persisted search and pagination state

## Tech Stack

- [Next.js](https://nextjs.org) 16 (App Router, Server Components)
- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) 4
- [shadcn/ui](https://ui.shadcn.com) + [Radix UI](https://www.radix-ui.com)
- [Zod](https://zod.dev) for runtime validation
- [nuqs](https://nuqs.47ng.com) for URL query state
- [Biome](https://biomejs.dev) for linting and formatting

## Getting Started

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

```
src/
├── app/                  # Pages and layouts (App Router)
│   ├── people/           # Characters list + detail
│   ├── planets/          # Planets list + detail
│   ├── starships/        # Starships list + detail
│   ├── films/            # Films list + detail
│   ├── species/          # Species list + detail
│   └── vehicles/         # Vehicles list + detail
├── components/           # Shared UI components
│   ├── ui/               # shadcn primitives
│   ├── pagination.tsx    # Pagination control
│   ├── search-form.tsx   # Search input
│   └── detail-field.tsx  # Detail page field display
└── lib/
    ├── swapi.ts          # API client + Zod schemas
    ├── navigation.ts     # Type-safe route helpers
    └── search-params.ts  # Query parameter parsing
```
