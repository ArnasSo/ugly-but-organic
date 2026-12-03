import Input from "./Input";
import {
  Form,
  useSubmit,
  useNavigation,
  useNavigationType,
} from "react-router";
import { useEffect, useRef } from "react";

export default function SearchBar({ search, category }) {
  const submit = useSubmit();
  const navigation = useNavigation();
  const navigationType = useNavigationType();

  // useRef stores the timer without causing a new render
  const timeoutRef = useRef(null);
  const formRef = useRef(null);

  // keep the latest search information available to the delayed submission
  const latestSearch = useRef({ search, category, navigation });

  useEffect(() => {
    latestSearch.current = { search, category, navigation };
  }, [search, category, navigation]);

  // clear the timer when leaving the page or changing category
  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, [category]);

  // restore the search field when using browser back or forward
  useEffect(() => {
    if (navigationType === "POP") {
      clearTimeout(timeoutRef.current);

      const input = formRef.current?.elements.namedItem("search");

      if (input) {
        input.value = search;
      }
    }
  }, [search, category, navigationType]);

  function submitSearch(form, automatic = true) {
    // collect the current values from the search form
    const formData = new FormData(form);

    // remove unnecessary spaces before sending the request
    const searchTerm = String(formData.get("search") || "").trim();

    // wait for at least 3 characters when searching automatically
    // an empty search is allowed so users can clear their search
    if (
      automatic &&
      searchTerm.length > 0 &&
      searchTerm.length < 3
    ) {
      return;
    }

    const current = latestSearch.current;

    // check whether the same search is already being loaded
    const pendingLocation = current.navigation.location;

    const pendingParams = pendingLocation
      ? new URLSearchParams(pendingLocation.search)
      : null;

    const pendingSearch = pendingParams?.get("search")?.trim() || "";
    const pendingCategory = pendingParams?.get("category") || "";

    const isPendingBrowse =
      pendingLocation?.pathname === "/browse";

    // avoid submitting the same search while it is already loading
    if (
      isPendingBrowse &&
      pendingSearch === searchTerm &&
      pendingCategory === current.category
    ) {
      return;
    }

    // avoid another request if the search has not changed
    // allow submission if a different search is currently loading
    if (!isPendingBrowse && searchTerm === current.search) {
      return;
    }

    // update the submitted values with the normalised search term
    formData.set("search", searchTerm);
    formData.set("category", current.category);
    formData.set("page", "1");

    // replace avoids creating a browser history entry for every search
    submit(formData, {
      method: "get",
      action: "/browse",
      replace: true,
    });
  }

  function handleChange(event) {
    const form = event.currentTarget;

    // cancel the previous timer whenever the user continues typing
    clearTimeout(timeoutRef.current);

    // wait 400ms before submitting the search
    timeoutRef.current = setTimeout(() => {
      submitSearch(form);
    }, 400);
  }

  function handleSubmit(event) {
    // prevent the default submission so we can normalise the search
    event.preventDefault();

    // pressing enter should not trigger another delayed submission
    clearTimeout(timeoutRef.current);

    // false allows shorter search terms when submitting manually
    submitSearch(event.currentTarget, false);
  }

  return (
    <section className="px-8 py-6">
      <h1 className="text-xl font-bold text-text-01">
        Odd looks. Organic goodness.
      </h1>

      <p className="mt-2 text-sm font-normal text-text-02">
        Reserve affordable organic produce online and pick up at the next
        farmers' market in Aarhus.
      </p>

      {/* role search identifies this form as a search landmark */}
      <Form
        ref={formRef}
        method="get"
        action="/browse"
        role="search"
        aria-label="Product search"
        className="mt-5"
        onChange={handleChange}
        onSubmit={handleSubmit}
      >
        <Input
          variant="search"
          type="search"
          name="search"
          label="Search products"
          placeholder="Find fresh products by name"
          defaultValue={search}
        />

        <p className="mt-2 text-xs text-text-02">
          Enter at least 3 characters to search automatically.
          Press Enter to search sooner.
        </p>

        {/* keep the selected category and reset pagination */}
        <input type="hidden" name="page" value="1" />
        <input type="hidden" name="category" value={category} />
      </Form>
    </section>
  );
}