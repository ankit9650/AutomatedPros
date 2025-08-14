// src/pages/DetailPage.jsx
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchPokemonById } from "../utils/apis";
import { faBackward } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCaretLeft } from "@fortawesome/free-solid-svg-icons/faCaretLeft";
// import { TypeBadge } from "../components/TypeBadge"; // Assume we have this component

function DetailPage() {
  const { id } = useParams();

  const {
    data: pokemon,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["pokemon", id],
    queryFn: () => fetchPokemonById(id),
  });

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );

  if (isError)
    return (
      <div className="p-4 max-w-3xl mx-auto text-center">
        <p className="text-red-500 text-xl">Failed to load Pokémon details.</p>
        <Link
          to="/"
          className="mt-4 inline-block text-blue-500 hover:text-blue-700"
        >
          ← Back to Home
        </Link>
      </div>
    );

  // Helper function to format stats
  const formatStatName = (name) => {
    return name
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <Link
          to="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors mb-6"
        >
          <FontAwesomeIcon icon={faCaretLeft} />
          Back to Pokedex
        </Link>

        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg overflow-hidden">
          {/* Header with ID and name */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-lg font-semibold opacity-80">
                  #{String(pokemon.id).padStart(3, "0")}
                </span>
                <h1 className="text-4xl font-bold capitalize mt-1">
                  {pokemon.name}
                </h1>
              </div>
              {/* <div className="flex space-x-2">
                {pokemon.types.map((type) => (
                  <TypeBadge key={type.type.name} type={type.type.name} />
                ))}
              </div> */}
            </div>
          </div>

          {/* Main content */}
          <div className="p-6 md:flex">
            {/* Image section */}
            <div className="md:w-1/2 flex flex-col items-center">
              <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 mb-4">
                <img
                  src={
                    pokemon.sprites?.other?.["official-artwork"]
                      ?.front_default ||
                    pokemon.sprites?.front_default ||
                    "/placeholder.png" // optional fallback image
                  }
                  alt={pokemon.name}
                  className="w-64 h-64 object-contain mx-auto"
                />
              </div>

              {/* Additional sprites */}
              <div className="grid grid-cols-3 gap-2 w-full max-w-xs">
                <img
                  src={pokemon.sprites.front_default}
                  alt={`${pokemon.name} front`}
                  className="bg-gray-100 dark:bg-gray-800 rounded p-1"
                />
                <img
                  src={pokemon.sprites.back_default}
                  alt={`${pokemon.name} back`}
                  className="bg-gray-100 dark:bg-gray-800 rounded p-1"
                />
                <img
                  src={pokemon.sprites.front_shiny}
                  alt={`Shiny ${pokemon.name}`}
                  className="bg-gray-100 dark:bg-gray-800 rounded p-1"
                />
              </div>
            </div>

            {/* Details section */}
            <div className="md:w-1/2 md:pl-6 mt-6 md:mt-0">
              {/* Physical attributes */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-6">
                <h2 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
                  Physical Attributes
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Height
                    </p>
                    <p className="font-medium">
                      {(pokemon.height / 10).toFixed(1)} m
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Weight
                    </p>
                    <p className="font-medium">
                      {(pokemon.weight / 10).toFixed(1)} kg
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Base Experience
                    </p>
                    <p className="font-medium">
                      {pokemon.base_experience || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Abilities
                    </p>
                    <p className="font-medium capitalize">
                      {pokemon.abilities
                        .map((a) => a.ability.name.replace("-", " "))
                        .join(", ")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <h2 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
                  Base Stats
                </h2>
                <div className="space-y-3">
                  {pokemon.stats.map((stat) => (
                    <div key={stat.stat.name}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="capitalize font-medium text-gray-700 dark:text-gray-300">
                          {formatStatName(stat.stat.name)}
                        </span>
                        <span className="font-semibold">{stat.base_stat}</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{
                            width: `${Math.min(
                              100,
                              (stat.base_stat / 255) * 100
                            )}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailPage;
