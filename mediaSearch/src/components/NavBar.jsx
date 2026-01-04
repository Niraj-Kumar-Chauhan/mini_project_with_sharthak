import React from "react";
import { Link, useLocation } from "react-router-dom";

function NavBar() {
  const location = useLocation(); // current path to highlight active link

  return (
    <div className="w-64 min-h-screen bg-gray-900 text-white flex flex-col p-6 shadow-lg">
      <h2 className="text-3xl font-bold mb-10 text-blue-400">MediaSearch</h2>

      <nav className="flex flex-col gap-4">
        <Link
          to="/"
          className={`px-4 py-2 rounded-lg transition-all duration-200 
            ${location.pathname === "/" 
              ? "bg-blue-600 text-white shadow-md" 
              : "hover:bg-gray-700 hover:text-blue-400"} 
            active:scale-95`}
        >
          Search
        </Link>

        <Link
          to="/collections"
          className={`px-4 py-2 rounded-lg transition-all duration-200 
            ${location.pathname === "/collections" 
              ? "bg-blue-600 text-white shadow-md" 
              : "hover:bg-gray-700 hover:text-blue-400"} 
            active:scale-95`}
        >
          Collections
        </Link>
      </nav>
    </div>
  );
}

export default NavBar;
