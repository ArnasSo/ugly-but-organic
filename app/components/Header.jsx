import { useState } from "react";
import { NavLink } from "react-router";
import Navigation from "./Navigation.jsx";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    // return focus to the menu button before hiding the navigation
    document.getElementById("menu-toggle")?.focus();

    setIsMenuOpen(false);
  }

  return (
    <header className="bg-background text-text-01">
      <div className="flex items-center justify-between px-5 py-3">
        {/* logo */}
        <NavLink
          to="/"
          aria-label="Oddganic home"
          className="flex items-center gap-2"
        >
          <span className="text-xl font-bold">
            <span aria-hidden="true">🌱</span> Oddganic
          </span>
        </NavLink>

        {/* header icons */}
        <div className="flex items-center gap-2">
          <button
            id="menu-toggle"
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-11 w-11 items-center justify-center"
          >
            <img src="/tabler_menu-2-filled.svg" alt="" className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* keep the navigation available in the dom so aria-controls can reference it */}
      <Navigation isMenuOpen={isMenuOpen} onClose={closeMenu} />
    </header>
  );
}
