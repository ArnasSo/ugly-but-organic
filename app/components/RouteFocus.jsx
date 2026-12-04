import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

export default function RouteFocus() {
  // pathname contains the current page path without search parameters
  const { pathname } = useLocation();

  // store the previous pathname so we can detect actual page changes
  const previousPath = useRef(pathname);

  useEffect(() => {
    // skip the initial page load and updates to search parameters
    if (previousPath.current === pathname) {
      return;
    }

    // remember the new pathname for the next navigation
    previousPath.current = pathname;

    // find the main heading of the newly rendered page
    const heading = document.querySelector("main h1");

    if (heading) {
      // move keyboard focus without overriding scroll restoration
      heading.focus({ preventScroll: true });
    }
  }, [pathname]);

  // this component handles behaviour and does not render visible content
  return null;
}
