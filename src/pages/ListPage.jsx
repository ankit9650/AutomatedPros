import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faHeart,
  faSort,
  faChevronLeft,
  faChevronRight,
  faExclamationTriangle,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { fetchPokemonByIds, fetchPokemonList } from "../utils/apis";
import useFav from "../hooks/useFav";
import SkeletonCard from "../components/SkeletonCard";
import CharCard from "../components/CharCard";

function ListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { favorites, toggleFavorite } = useFav();

  const page = Number(searchParams.get("page") || 1);
  const name = searchParams.get("q") || "";
  const sort = searchParams.get("sort") || "id_asc";
  const favoritesOnly = searchParams.get("favorites") === "true";

  const [searchInput, setSearchInput] = useState(name);
  useEffect(() => setSearchInput(name), [name]);

  // Debounce search -> update URL
  useEffect(() => {
    const t = setTimeout(() => {
      const val = searchInput.trim();
      updateParams("q", val || null);
      if (page !== 1) updateParams("page", 1);
    }, 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  function updateParams(key, value) {
    const next = new URLSearchParams(searchParams);
    if (!value) next.delete(key);
    else next.set(key, String(value));
    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, { replace: false });
    }
  }

  // Fetch list
  const listQuery = useQuery({
    enabled: !favoritesOnly,
    queryKey: ["pokemonList", { page, name }],
    queryFn: ({ signal }) => fetchPokemonList({ page, name, limit: 8, signal }),
    keepPreviousData: true,
  });

const favoritesQuery = useQuery({
  enabled: favoritesOnly && favorites.length > 0,
  queryKey: ["favorites", favorites],
  queryFn: ({ signal }) => fetchPokemonByIds(favorites, signal), 
});

const characters = useMemo(() => {
  let raw = [];

  if (favoritesOnly) {
    raw = favoritesQuery.data || [];
  } else {
    raw = listQuery.data?.results || [];
  }

  // ✅ Sorting
  const sorted = [...raw];
  if (sort === "name_asc") sorted.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "name_desc") sorted.sort((a, b) => b.name.localeCompare(a.name));
  if (sort === "id_asc") sorted.sort((a, b) => a.id - b.id);
  if (sort === "id_desc") sorted.sort((a, b) => b.id - a.id);

  return sorted;
}, [favoritesOnly, favoritesQuery.data, listQuery.data, sort]);


  const isLoading = favoritesOnly
    ? favoritesQuery.isLoading
    : listQuery.isLoading;
  const isError = favoritesOnly ? favoritesQuery.isError : listQuery.isError;
  const refetch = favoritesOnly ? favoritesQuery.refetch : listQuery.refetch;

  const totalCount = favoritesOnly
    ? characters.length
    : listQuery.data?.count || 0;

  const hasNext = page * 8 < totalCount;
  const hasPrev = page > 1;

  const handlePageChange = (newPage) => {
    updateParams("page", newPage);
  };

  return (
    <div className="p-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
          Pokémon Collection
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          {favoritesOnly
            ? `Viewing your ${favorites.length} favorite Pokémon`
            : `Browse through hundreds of Pokémon`}
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 mb-6 border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <FontAwesomeIcon
            icon={faSearch}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search Pokémon..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="pl-10 pr-3 py-2 border rounded-lg w-full"
          />
        </div>

        {/* Sort */}
        <div className="flex gap-3 items-center">
          <select
            value={sort}
            onChange={(e) => updateParams("sort", e.target.value)}
            className="pl-3 pr-8 py-2 border rounded-lg bg-white dark:bg-gray-700 dark:text-white"
          >
            <option value="id_asc">ID ↑</option>
            <option value="id_desc">ID ↓</option>
            <option value="name_asc">Name A-Z</option>
            <option value="name_desc">Name Z-A</option>
          </select>

          {/* Favorites toggle */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={favoritesOnly}
              onChange={(e) =>
                updateParams("favorites", e.target.checked ? "true" : null)
              }
            />
            <FontAwesomeIcon icon={faHeart} className="text-red-500" />
            Favorites
          </label>
        </div>
      </div>

      {/* States */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {isError && (
        <div className="p-6 bg-red-50 dark:bg-red-900/30 rounded-lg flex flex-col items-center text-center">
          <FontAwesomeIcon
            icon={faExclamationTriangle}
            className="text-red-500 text-3xl mb-3"
          />
          <p className="mb-3 text-lg font-medium">Something went wrong</p>
          <button
            onClick={refetch}
            className="px-4 py-2 bg-red-600 text-white rounded-lg"
          >
            Retry
          </button>
        </div>
      )}

      {!isLoading && !isError && characters.length === 0 && (
        <p className="text-center text-gray-500">
          No Pokémon found matching your criteria.
        </p>
      )}

      {/* Grid */}
      {!isLoading && !isError && characters.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {characters.map((pokemon) => (
              <CharCard
                key={pokemon.id}
                pokemon={pokemon}
                isFavorite={favorites.includes(pokemon.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>

          {/* Pagination */}
          {!favoritesOnly && (
            <div className="flex gap-2 mt-8 justify-center">
              <button
                disabled={!hasPrev}
                onClick={() => handlePageChange(page - 1)}
                className="px-4 py-2 bg-gray-200 text-black rounded-lg disabled:opacity-50"
              >
                <FontAwesomeIcon icon={faChevronLeft} /> Previous
              </button>
              <span className="px-4 py-2">Page {page}</span>
              <button
                disabled={!hasNext}
                onClick={() => handlePageChange(page + 1)}
                className="px-4 py-2 bg-gray-200 text-black rounded-lg disabled:opacity-50"
              >
                Next <FontAwesomeIcon icon={faChevronRight} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ListPage;
