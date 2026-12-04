import { NavLink } from "react-router";

// navigation links for the hamburger menu in the header
export default function Navigation({ isMenuOpen, onClose }) {
  // onClose allows us to close the menu after selecting a link
  return (
    <nav id="main-navigation" aria-label="Main navigation" hidden={!isMenuOpen}>
      <ul className="flex flex-col gap-4 p-4">
        <li>
          <NavLink to="/" end onClick={onClose}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/browse?page=1" onClick={onClose}>
            Browse products
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
