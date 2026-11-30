import { useState } from "react";
import { NavLink } from "react-router";
import Navigation from "./Navigation.jsx";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-background text-text-01">
      <div className="flex items-center justify-between px-5 py-3">
        {/* logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <span className="text-xl font-bold">🌱 Oddganic</span>
        </NavLink>

        {/* header icons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Search"
            className="flex h-11 w-11 items-center justify-center"
          >
            <img src="/tabler_search.svg" alt="" className="h-6 w-6" />
          </button>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-11 w-11 items-center justify-center"
          >
            <img src="/tabler_menu-2-filled.svg" alt="" className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* navigation menu */}
      {isMenuOpen && <Navigation onClose={() => setIsMenuOpen(false)} />}
    </header>
  );
}
