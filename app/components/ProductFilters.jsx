import { useState, useRef } from "react";
import { Form } from "react-router";
import Button from "./Button";

// receives the selected category and active search from the browse page
export default function ProductFilters({ category, search }) {
  // keeps track of whether the filter menu is open
  const [isOpen, setIsOpen] = useState(false);

  // stores a reference to the filter button
  const filterButtonRef = useRef(null);

  // closes the filter menu and returns keyboard focus to the button
  function handleSubmit() {
    setIsOpen(false);
    filterButtonRef.current?.focus();
  }

  return (
    <div>
      <Button
        ref={filterButtonRef}
        aria-expanded={isOpen}
        aria-controls="product-filters"
        className="border border-control-border bg-surface text-text-01 flex items-center gap-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        {/* decorative icon hidden from screen readers */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M4 6h16M7 12h10M10 18h4" />
        </svg>
        Filters
      </Button>

      {/* keeps the form in the dom but hides it when closed */}
      <Form
        id="product-filters"
        hidden={!isOpen}
        method="get"
        className="border border-border bg-surface rounded-md p-4 mt-2 space-y-3"
        onSubmit={handleSubmit}
      >
        {/* connects the label to the select element */}
        <label htmlFor="category">Category</label>

        {/* resets the selected option when the active category changes */}
        <select
          key={category}
          id="category"
          name="category"
          defaultValue={category}
          className="block w-full border border-control-border rounded-md p-2"
        >
          <option value="">All products</option>
          <option value="Vegetables">Vegetables</option>
          <option value="Fruits">Fruits</option>
        </select>

        {/* preserve the active search when applying a category */}
        <input type="hidden" name="search" value={search} />

        {/* start from the first page when applying filters */}
        <input type="hidden" name="page" value="1" />

        <Button type="submit">Apply filters</Button>
      </Form>
    </div>
  );
}