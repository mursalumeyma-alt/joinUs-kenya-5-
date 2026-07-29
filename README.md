# JoinUs Kenya

A Meetup-style events platform for Kenya, built on Vite + React + Convex.

## Project structure

```
convex/           backend: schema, auth, queries/mutations, seed data
src/
  main.jsx        app entry — wraps everything in ConvexAuthProvider
  App.jsx          the full page (hero, events, categories, cities, footer, ...)
  data.js          static content (categories, cities, icons) that doesn't need a database
  index.css        all styles, ported from the original static design
public/
  favicon.svg
index.html         Vite's HTML entry point
```

## Pages

| Route | Data source | Notes |
|---|---|---|
| `/` | Convex (`events.listByCity`, `events.listOnline`) | Home |
| `/search` | `src/data/staticEvents.js` | client-side filter, 500ms simulated loading for the skeleton state |
| `/events/:id` | `src/data/staticEvents.js` | shows a "not wired up yet" state for ids it doesn't recognize |
| `/login` | Convex Auth | email + password, toggles sign in / sign up |
| `/create` | Convex (`events.create`) | real mutation — gated behind sign-in |
| `/my-events` | Convex (`events.listMine`) | the one page with real, per-user data |

See `BUILDLOG.md` for the reasoning behind each of these choices.

## Shared components

`src/components/EventCard.jsx` is the only event card in the codebase — Home, Search, and My Events all render it, whether the event came from Convex (`_id`) or the static fixture file (`id`). `EmptyState` and `EventCardSkeleton` are similarly shared rather than duplicated per page.

## First run

```bash
npm install
npx convex dev
```

The first time you run `npx convex dev` it will:
- prompt you to log in / create a free Convex account
- create a new Convex project
- generate `convex/_generated/` (the typed API used by `import { api } from "../convex/_generated/api"`)
- write your deployment URL into `.env.local` as `VITE_CONVEX_URL`

Leave that command running in one terminal (it keeps functions in sync as you edit them), then in a second terminal:

```bash
npm run seed   # loads the demo events into the database — safe to run once
npm run dev    # starts the Vite dev server, usually on http://localhost:5173
```

## Auth

Email + password accounts, via `@convex-dev/auth`. Log in / sign up from the nav — no email-sending service required for this provider.

## What's static vs. live

| Data | Source |
|---|---|
| Events near you, upcoming online events | Convex (`convex/events.ts`) — live, updates in real time |
| Log in / sign up state | Convex Auth (`convex/auth.ts`) |
| Categories, popular towns, testimonials | `src/data.js` — intentionally static, no reason to query a database for a fixed list of 9 categories |

## Next steps worth doing

- A city dropdown wired to `EventsGrid`'s query arg (currently hardcoded to Nairobi)
- A `groups` table so "Popular towns" group counts are real instead of placeholder numbers
- An RSVP button on each event card, calling the already-written `events.rsvp` mutation
