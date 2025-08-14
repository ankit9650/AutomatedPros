import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    // Check for saved theme or system preference
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) return savedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="relative inline-flex items-center justify-center w-14 h-8 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {/* Track */}
      <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        {/* Thumb with icons */}
        <div
          className={`absolute top-1/2 -translate-y-1/2 flex items-center justify-center w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ${
            theme === "light" ? "left-1 bg-yellow-300" : "left-7 bg-gray-300"
          }`}
        >
          {theme === "light" ? (
            <span className="text-xs">☀️</span>
          ) : (
            <span className="text-xs">🌙</span>
          )}
        </div>
      </div>
    </button>
  );
}
