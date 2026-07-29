# BUILDLOG.md

Running log of prompts, decisions, mistakes, and fixes for JoinUs Kenya. Newest at the bottom.

---

## Week 1 — Static interface

**Prompt:** "Build me a Meetup clone" (reference screenshot attached), narrowed to Kenya locations/categories, invented content, no backend.

**Decisions:**
- Skipped photography entirely — went with illustrated/gradient cards instead of stock photos, since there was no way to source real images in this environment and it kept the visual language consistent.
- Signature element: a hand-drawn SVG "route map" in the hero connecting Nairobi, Mombasa, Kisumu, Nakuru, Eldoret, Thika, Naivasha with a dotted line — reused the same dotted-line motif in the "How it works" connector so it reads as one system, not a one-off decoration.
- Deliberately avoided the generic "cream + terracotta" AI-default palette by pairing rust/acacia-green/marigold with a deep plum "dusk" for dark sections.

**Output:** single static `index.html`, no build step.

---

## Week 2 — Convex backend + real accounts

**Prompt:** "Wire the UI to a real Convex backend and real user accounts, without rebuilding a single screen."

**Mistake caught before it shipped:** almost wrote the frontend wiring assuming `@convex-dev/auth` had a framework-agnostic vanilla-JS client (matching the existing plain HTML/JS site). Searched the current docs first instead of assuming from training data — Convex Auth's official client is React-only. That changed the plan: "don't rebuild a screen" ended up meaning *pixel-identical markup*, but the file had to become a thin React shell, not stay a static `.html`.

**Decisions:**
- `organizerId` on `events` made optional in the schema, specifically so seed/demo data doesn't need a real user attached to it.
- Password auth over magic-link/OTP — no email-sending service to configure, works for a demo without extra setup.

**Output:** `convex/schema.ts`, `auth.ts`, `http.ts`, `events.ts`, `profiles.ts`, `seed.ts` + a partial React conversion (two data sections only, rest of the page left as a description of the pattern).

---

## Week 2.5 — Full project scaffold

**Prompt:** "Generate the complete project structure as a ZIP... so I can open it directly in VS Code and run `npm install`."

**Mistake, caught immediately:** the first zip build picked up a stray empty directory (`{src,convex,public}`) left over from a shell one-liner that used brace expansion before the target folder existed — `mkdir` created a literally-named folder instead of three folders. Fix: deleted it, rebuilt the zip from a clean `find` listing, and verified the file count before shipping.

**Decision:** finished converting the *entire* page to JSX this pass (not just the two data sections) — categories, cities, how-it-works, stories, footer all ported, since "open directly in VS Code and run" implies it should actually work end to end, not just demonstrate a pattern.

**Output:** `joinus-kenya.zip` — full Vite + React + Convex project.

---

## Week 3 — Five supporting pages

**Prompt:** Search results, event details, sign-up/login, create-event form, My Events. One shared `EventCard`. A static fixture file of original events (brief said "Minnesota" — leftover from the original template, since the whole project has been Kenya from message one; kept it Kenya rather than introducing a second country).

**Decisions:**
- Split the fixture data deliberately: Search and Event Details run on a static `staticEvents.js` file (15 invented events across 7 towns), while **My Events** hits a real Convex query (`events.listMine`) filtered by `organizerId`. That's the one page where "static" would actually be misleading — it's inherently per-user data.
- Since `events.create` already existed from Week 2, wired Create Event to it for real rather than stubbing it — the form writes an actual row, and it shows up on My Events immediately. Rough polish, real function.
- `EventCard` normalizes on `event._id ?? event.id` so it doesn't care whether it's rendering a Convex doc or a static fixture — same component, three pages, zero duplication.
- Event Details intentionally does *not* 404 on an unrecognized id (e.g. an event created through the form). It shows an explicit "not wired up yet" empty state instead, so clicking a real event card from My Events doesn't look like a broken link — it looks like an honest boundary of this week's scope.
- Extracted `Header`/`Footer`/`AuthControls` out of the old single `App.jsx` so all six pages share one nav and one footer instead of six near-copies.

**Known rough edges, left rough on purpose:**
- Search is client-side `.filter()` over 15 fixtures, not a real query — fine for now, becomes `api.events.search` later.
- No RSVP persistence yet — the button on Event Details is inert.
- City is hardcoded to Nairobi on Home; the search page is the only place city is actually selectable.

**Output:** `joinus-kenya.zip`, updated — `src/pages/*` (5 new + Home extracted), `src/components/*` (EventCard, EventCardSkeleton, EmptyState, Header, Footer, AuthControls), `src/data/staticEvents.js`, CSS additions for skeletons/focus states/empty states/the new layouts, `convex/events.ts` gained `listMine`, `convex/schema.ts` gained a `by_organizer` index.
