import { Link } from "react-router-dom";

function CharCard({ pokemon, isFavorite, onToggleFavorite }) {
  if (!pokemon) {
    return (
      <div className="animate-pulse bg-gray-100 dark:bg-gray-800 rounded-xl p-6 shadow-sm h-80 flex items-center justify-center">
        <div className="text-gray-400 dark:text-gray-500">
          Loading Pokémon...
        </div>
      </div>
    );
  }

  return (
    <div className="group relative bg-white dark:bg-gray-700 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 dark:border-gray-600 hover:border-gray-200 dark:hover:border-gray-500">
      {/* Favorite badge */}
      {isFavorite && (
        <div className="absolute top-2 right-2 bg-yellow-400 dark:bg-yellow-500 text-gray-900 dark:text-gray-900 text-xs font-bold px-2 py-1 rounded-full shadow-sm">
          ★ Favorite
        </div>
      )}

      {/* Pokemon Image */}
      <Link to={`/pokemon/${pokemon.id}`} className="block">
        <div className="bg-gray-50 dark:bg-gray-600 p-4 flex justify-center">
          <img
            src={pokemon.image}
            alt={pokemon.name}
            className="w-full h-48 object-contain transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      </Link>

      {/* Pokemon Info */}
      <div className="p-4">
        <Link to={`/pokemon/${pokemon.id}`}>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-900 capitalize mb-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            {pokemon.name}
          </h2>
        </Link>

        {/* Type Badges */}
        <div className="flex flex-wrap gap-1 mb-3">
          {(pokemon.type || "").split(",").map((type, index) => (
            <span
              key={index}
              className="text-xs px-2 py-1 rounded-full capitalize font-medium"
              style={{
                backgroundColor: getTypeColor(type.trim()).bg,
                color: getTypeColor(type.trim()).text,
              }}
            >
              {type.trim()}
            </span>
          ))}
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite?.(pokemon.id);
          }}
          className={`w-full mt-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
            isFavorite
              ? "bg-yellow-400 hover:bg-yellow-500 dark:bg-yellow-500 dark:hover:bg-yellow-600 text-gray-900"
              : "bg-gray-100 hover:bg-gray-200 dark:bg-gray-600 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-200"
          }`}
          aria-label={
            isFavorite
              ? `Remove ${pokemon.name} from favorites`
              : `Add ${pokemon.name} to favorites`
          }
        >
          {isFavorite ? (
            <>
              <span className="text-lg">★</span>
              <span>Favorited</span>
            </>
          ) : (
            <>
              <span className="text-lg">☆</span>
              <span>Add to Favorites</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

// Helper function for type colors (add this outside your component)
function getTypeColor(type) {
  const typeColors = {
    normal: { bg: "#A8A878", text: "#FFF" },
    fire: { bg: "#F08030", text: "#FFF" },
    water: { bg: "#6890F0", text: "#FFF" },
    electric: { bg: "#F8D030", text: "#000" },
    grass: { bg: "#78C850", text: "#FFF" },
    ice: { bg: "#98D8D8", text: "#000" },
    fighting: { bg: "#C03028", text: "#FFF" },
    poison: { bg: "#A040A0", text: "#FFF" },
    ground: { bg: "#E0C068", text: "#000" },
    flying: { bg: "#A890F0", text: "#FFF" },
    psychic: { bg: "#F85888", text: "#FFF" },
    bug: { bg: "#A8B820", text: "#FFF" },
    rock: { bg: "#B8A038", text: "#FFF" },
    ghost: { bg: "#705898", text: "#FFF" },
    dragon: { bg: "#7038F8", text: "#FFF" },
    dark: { bg: "#705848", text: "#FFF" },
    steel: { bg: "#B8B8D0", text: "#000" },
    fairy: { bg: "#EE99AC", text: "#000" },
  };

  return typeColors[type.toLowerCase()] || { bg: "#777", text: "#FFF" };
}

export default CharCard;
