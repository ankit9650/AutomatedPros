import React, { Suspense, lazy } from "react";
import { Routes, Route, Link } from "react-router-dom";
import ThemeToggle from "./components/ThemeToggle";
import ListPage from "./pages/ListPage";
import DetailPage from "./pages/DetailPage";

const DetailPAge = lazy(() => import("./pages/DetailPage"));

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <header className="p-4 flex justify-between items-center bg-white dark:bg-gray-800 shadow">
        <Link to="/" className="text-xl font-bold">Rick & Morty Explorer</Link>
        <ThemeToggle />
      </header>
      <main>
        <Routes>
          <Route path="/" element={<ListPage />} />
          <Route path="/pokemon/:id" element={<DetailPage />} />
          <Route
            path="/characters/:id"
            element={
              <Suspense fallback={<div className="p-4">Loading…</div>}>
                <DetailPAge />
              </Suspense>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
