import { Link } from "react-router";

// defines the title shown in the browser tab
export function meta() {
  return [{ title: "Page not found | Oddganic" }];
}

export default function NotFound() {
  return (
    <main className="px-5 py-16 text-center space-y-4">
      <h1 tabIndex={-1} className="text-4xl font-bold">
        404
      </h1>

      <h2 className="text-xl font-semibold">
        Page not found
      </h2>

      <p className="text-sm text-text-02">
        This page is not available in our current prototype.
      </p>

      <Link
        to="/"
        className="inline-block rounded-md bg-primary px-6 py-3
          font-medium text-text-inverse"
      >
        Back to home
      </Link>
    </main>
  );
}