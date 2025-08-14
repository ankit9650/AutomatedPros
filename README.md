# Resource Explorer — React + Vite + Tailwind + React Query

A small, polished SPA that explores the **Rick & Morty API**. It supports search, filter, sort, pagination, detail view, favorites with localStorage, optimistic toggles, theme toggle, URL‑state sync, cancellation via `AbortController` (through React Query), skeletons, error states, and scroll restoration.

## Quick start

```bash
# 1) Install deps
npm install

# 2) Run dev server
npm run dev

# 3) Build for prod
npm run build && npm run preview
```

## Requirements coverage

- **List + detail view**: `/` shows characters with pagination; clicking opens `/characters/:id`.
- **Pagination**: server‑backed, page in URL (`?page=2`). Show first 10 page buttons + prev/next.
- **Search**: debounced (400ms), in URL (`?q=…`), cancel in‑flight via React Query `signal`.
- **Filters**: `status`, `species` bound to URL.
- **Sort**: `name asc/desc`, `created asc/desc` (client‑side on the current page).
- **URL is source of truth**: all state (q, status, species, sort, page, favorites) is in URL; reloading or sharing preserves state.
- **Favorites**: toggle from list & detail; persisted in `localStorage`. A `Favorites only` filter switches fetching to `/character/[ids]` and applies client‑side search/filter/sort.
- **Loading/Error**: skeleton cards, retry button.
- **Cancel in‑flight**: `fetch(..., { signal })` through React Query queryFn.
- **Nice‑to‑have**:
  - React Query caching + background refetch (staleTime 1 min).
  - Optimistic UI for favorite toggle.
  - Theme toggle (light/dark/system) persisted.
  - Code splitting: Detail route is `React.lazy` loaded.
  - Simple scroll restoration via `sessionStorage` keyed by `pathname+search`.

## Architecture

- **Vite** for fast dev.
- **React Router v6** for routing and URL search params.
- **React Query** for data fetching, caching, and request cancellation.
- **Tailwind** for styling (utility classes + a few component classes in `src/index.css`).

### Key files

```
src/
  App.jsx                 # routes + layout
  index.css               # Tailwind + small component classes
  lib/
    api.js                # API helpers (fetch with AbortController signal)
    favorites.js          # localStorage helpers (favorites + notes)
    useDebouncedValue.js  # debounce hook for search input
    useScrollRestoration.js # preserve scroll across navigations
  components/             # UI components
  pages/
    ListPage.jsx          # list/search/filter/sort/pagination
    DetailPage.jsx        # detail + note form + favorite
  state/theme.jsx         # theme provider + localStorage persistence
```

## Trade‑offs

- **Sort is client‑side** to keep API calls simple. This means sorting applies per page (or per fetched favorites list). If needed, implement server‑side sort by switching APIs or prefetching multiple pages (costly).
- **Favorites filter** uses `/character/[ids]` to load all favorites at once; search/filter on favorites are client‑side. For many favorites (100+), consider pagination/virtualization.
- **Scroll restoration** is minimal and keyed to URL; not browser‑type aware. Good enough for this scope.
- **Accessibility**: labels, focusable controls, alt text are included; further work (keyboard traps, skip links) can be added.

## What I'd ship next if time allowed

- **Virtualized list** (react‑window) once results exceed ~100.
- **Cypress/Playwright** smoke test for the happy path (load → search → open detail → back → favorite).
- **Persist query cache** to `localStorage` for faster cold loads.
- **Better pagination UI** (ellipsis around the active page, jump to last).
- **Episode/Location routes** to explore more of the API.
- **Skeletons** for image loads (blur‑up) and suspenseful transitions.

## Notes

- The app cancels previous requests when inputs change (React Query passes an `AbortSignal` to `fetch`).
- Empty states are explicit and helpful; error state has a retry button.
- Back/forward navigation preserves scroll using `sessionStorage`.
- The URL is the single source of truth; components derive their state from `useSearchParams`.
```

