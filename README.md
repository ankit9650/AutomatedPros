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
;
components derive their state from `useSearchParams`.
```

