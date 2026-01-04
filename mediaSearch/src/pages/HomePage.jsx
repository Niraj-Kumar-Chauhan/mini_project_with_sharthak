import React from "react";
import SearchBar from "../components/SearchBar";
import Tabs from "../components/Tabs";
import ResultGrid from "../components/ResultGrid";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function HomePage() {
  const { query } = useSelector((store) => store.search);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header / Nav */}
      <header className="flex justify-between items-center p-6 bg-gray-800 shadow-md">
        <h2 className="text-3xl font-bold text-blue-400">MediaSearch</h2>
        <nav className="flex gap-4">
          <Link
            to="/"
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              window.location.pathname === "/"
                ? "bg-blue-600 text-white shadow-md"
                : "hover:bg-gray-700 hover:text-blue-400"
            } active:scale-95`}
          >
            Search
          </Link>
          <Link
            to="/collections"
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              window.location.pathname === "/collections"
                ? "bg-blue-600 text-white shadow-md"
                : "hover:bg-gray-700 hover:text-blue-400"
            } active:scale-95`}
          >
            Collections
          </Link>
        </nav>
      </header>

      {/* Search Bar */}
      <div className="mt-8 px-6">
        <SearchBar />
      </div>

      {/* Tabs + Results */}
      {query && query.trim() !== "" && (
        <main className="px-6 mt-6">
          <Tabs />
          <ResultGrid />
        </main>
      )}
    </div>
  );
}

export default HomePage;
