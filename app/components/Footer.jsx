import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="bg-primary text-text-inverse px-5 py-8">
      {/* brand introduction */}
      <div className="mb-8">
        <Link
          to="/"
          className="text-xl font-bold focus-visible:outline-white"
        >
          <span aria-hidden="true">🌱</span> Oddganic
        </Link>

        <p className="mt-2 text-sm font-normal">
          We connect local farmers and consumers to make organic produce more
          affordable and reduce food waste.
        </p>
      </div>

      {/* footer navigation */}
      <nav
        aria-label="Footer navigation"
        className="grid grid-cols-2 gap-6"
      >
        <div>
          <h2 className="mb-3 text-base font-semibold text-secondary">
            Explore
          </h2>

          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <Link to="/browse" className="focus-visible:outline-white">
                Browse products
              </Link>
            </li>

            <li>
              <Link to="/farmers" className="focus-visible:outline-white">
                Meet our farmers
              </Link>
            </li>

            <li>
              <Link to="/restaurants" className="focus-visible:outline-white">
                For restaurants
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-base font-semibold text-secondary">
            Information
          </h2>

          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <Link to="/about" className="focus-visible:outline-white">
                About us
              </Link>
            </li>

            <li>
              <Link
                to="/#how-it-works"
                className="focus-visible:outline-white"
              >
                How it works
              </Link>
            </li>

            <li>
              <Link to="/contact" className="focus-visible:outline-white">
                Contact us
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* legal information */}
      <div className="mt-8 border-t border-white/25 pt-4">
        <div className="flex flex-wrap gap-4 text-xs font-semibold">
          <Link to="/privacy" className="focus-visible:outline-white">
            Privacy policy
          </Link>

          <Link to="/terms" className="focus-visible:outline-white">
            Terms & conditions
          </Link>
        </div>

        <p className="mt-3 text-xs font-semibold">
          © 2026 Oddganic
        </p>
      </div>
    </footer>
  );
}