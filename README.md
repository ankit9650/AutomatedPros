# ⚡ Pokémon Explorer — React + Vite + Tailwind + React Query

A fast, feature-rich single-page application (SPA) built with **React**, **Vite**, **Tailwind CSS**, and **React Query** to explore data from the [PokéAPI](https://pokeapi.co/).

**URL:** [pokeexplorer12.netlify.app](pokeexplorer12.netlify.app)

---

## ✨ Features

### 📜 Browsing
- **List View** — Paginated list of Pokémon (`?page=1`).
- **Detail View** — Click a Pokémon card to see `/pokemon/:id` with stats, types, abilities, and image.

### 📑 Pagination
- Server-backed pagination with **page number in URL**.
- First 10 page buttons + **Prev/Next** navigation.

### 🔎 Search
- **Partial matching** with debounced (400ms) search bound to URL (`?q=...`).
- Cancels in-flight requests using **AbortController** via React Query.
- Searches across **all Pokémon**, not just current page.

### 🎯 Filters & Sorting
- Filters: By type or other attributes (URL-bound).
- Sorting: `name asc/desc`, `id asc/desc` (client-side on current page).

### ⭐ Favorites
- Toggle favorites from list & detail views.
- Persisted in `localStorage`.
- **Favorites only** mode fetches multiple Pokémon by IDs and applies local search/filter/sort.

### ⚡ Performance
- React Query caching & background refetch (`staleTime: 1min`).
- Optimistic UI for favorite toggles.
- Scroll restoration using `sessionStorage`.

### 🌗 Theming
- Light/Dark/System theme toggle.
- Preference stored in `localStorage`.

### 🛡 Robust UX
- Skeleton loaders while fetching.
- Retry button on error states.
- Code-splitting with lazy-loaded detail route.

---

## 🏗 Tech Stack

| Tech                | Purpose |
|---------------------|---------|
| **React 18**        | UI library |
| **Vite**            | Fast dev server + optimized builds |
| **React Router v6** | Routing & URL state sync |
| **React Query**     | Data fetching, caching, and cancellation |
| **Tailwind CSS**    | Utility-first styling |
| **LocalStorage**    | Persistent favorites & theme |
| **PokéAPI**         | Pokémon data |

---

## 📂 Project Structure
src/
App.jsx # Routes & Layout
index.css # Tailwind + small component styles
lib/
api.js # PokéAPI helpers (with AbortController signal)
favorites.js # LocalStorage favorites helpers
useDebouncedValue.js # Debounce hook for search
useScrollRestoration.js # Scroll restoration hook
components/
PokemonCard.jsx # Pokémon card UI
SkeletonCard.jsx # Loading state card
ThemeToggle.jsx # Light/Dark mode switch
Pagination.jsx # Page navigation
Filters.jsx # Pokémon type filter
SortMenu.jsx # Sorting dropdown
pages/
ListPage.jsx # List/search/filter/sort/pagination
DetailPage.jsx # Pokémon details + favorite toggle
state/
theme.jsx # Theme provider + persistence

> All UI state (search, filter, sort, page, favorites) is **derived from URL parameters** via `useSearchParams`.

---

## 🚀 Getting Started

### 1️⃣ Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/pokemon-explorer.git
cd pokemon-explorer

### install dependencies
npm install
### run locally
npm run dev

