import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import Header from "./components/Header";
import Footer from "./components/Footer";

import "./app.css";

// defines the shared html structure of the application
export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

// shared layout so we dont have to import header and footer on every page
export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-text-01">
      <Header />

      {/* outlet renders the page that matches the current url */}
      {/* flex-1 fills the remaining space so the footer stays at the bottom */}
      <div className="flex-1">
        <Outlet />
      </div>

      <Footer />
    </div>
  );
}

// handles application errors and missing pages
export function ErrorBoundary({ error }) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="p-4">
      <h1>{message}</h1>
      <p>{details}</p>

      {/* display technical error details during development */}
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}