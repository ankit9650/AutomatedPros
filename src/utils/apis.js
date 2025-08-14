// src/utils/apis.js
const API_BASE = "https://pokeapi.co/api/v2";


//Main fetch function for Pokémon list with pagination + partial search

export async function fetchPokemonList({
  page = 1,
  name = "",
  limit = 8,
  signal,
}) {
  // Fetch all Pokémon names/URLs (max = 1000)
  const res = await fetch(`${API_BASE}/pokemon?limit=1000`, { signal });
  if (!res.ok) throw new Error("Failed to fetch Pokémon list");
  const data = await res.json();

  // Map minimal info with ID extracted from URL
  const allPokemon = data.results.map((p) => {
    const id = Number(p.url.split("/").filter(Boolean).pop());
    return { id, name: p.name };
  });

  // Filter by partial match if name provided
  let filtered = allPokemon;
  if (name.trim()) {
    const query = name.trim().toLowerCase();
    filtered = filtered.filter((p) => p.name.toLowerCase().includes(query));
  }

  // Pagination AFTER filtering
  const start = (page - 1) * limit;
  const end = start + limit;
  const paginated = filtered.slice(start, end);

  // Fetch detailed info for paginated Pokémon
  const detailed = await Promise.all(
    paginated.map(async (p) => {
      const detailRes = await fetch(`${API_BASE}/pokemon/${p.id}`, { signal });
      if (!detailRes.ok)
        throw new Error(`Failed to fetch Pokémon with id: ${p.id}`);
      const detailData = await detailRes.json();
      return mapPokemon(detailData);
    })
  );

  return { results: detailed, count: filtered.length };
}


//Fetch single Pokémon by ID

export async function fetchPokemonById(id) {
  const res = await fetch(`${API_BASE}/pokemon/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch Pokémon with id: ${id}`);
  const p = await res.json();
  return mapPokemonFull(p);
}

// For full detail (not just list)
function mapPokemonFull(p) {
  return {
    ...p, // keep original props for abilities, stats, etc.
    image:
      p.sprites?.other?.["official-artwork"]?.front_default ||
      p.sprites?.front_default ||
      "", // fallback to empty string
  };
}



// Fetch multiple Pokémon by an array of IDs

export async function fetchPokemonByIds(ids = [], signal) {
  const results = await Promise.all(
    ids.map(async (id) => {
      const res = await fetch(`${API_BASE}/pokemon/${id}`, { signal });
      if (!res.ok) throw new Error(`Failed to fetch Pokémon with id: ${id}`);
      const p = await res.json();
      return mapPokemon(p);
    })
  );
  return results;
}


function mapPokemon(p) {
  return {
    id: p.id,
    name: p.name,
    image: p.sprites?.other?.["official-artwork"]?.front_default ?? "",
    type: p.types?.map((t) => t.type.name).join(", ") ?? "",
    height: p.height,
    weight: p.weight,
  };
}
