import { useState } from "react";
import { Form } from "react-router";
import Button from "./Button";

// receives the selected category and active search from the browse page
export default function ProductFilters({ category, search }) {
  // useState allows us to keep track of whether the filter menu is open
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* clicking the button changes isOpen to its opposite value */}
      <Button
        aria-expanded={isOpen}
        className="border border-border bg-surface text-text-01 flex items-center gap-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        {/* using an svg for the filter icon so we dont need an icon library */}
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

      {/* the form is only rendered when isOpen is true */}
      {isOpen && (
        // using react router Form with get method to update the url
        // onSubmit closes the filter menu after applying the filter
        <Form
          id="product-filters"
          hidden={!isOpen}
          method="get"
          // className="border border-border bg-surface rounded-md p-4 mt-2 space-y-3"
          // onSubmit={() => setIsOpen(false)}
        >
          {/* htmlFor connects the label to the select element with the same id */}
          <label htmlFor="category">Category</label>

          {/* defaultValue keeps the previously selected category visible */}
          <select
            id="category"
            name="category"
            defaultValue={category}
            className="block w-full border border-border rounded-md p-2"
          >
            {/* an empty value means we dont want to filter by category */}
            <option value="">All products</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Fruits">Fruits</option>
          </select>

          {/* preserve the active search when applying a category */}
          <input type="hidden" name="search" value={search} />

          {/* start from the first page when applying filters */}
          <input type="hidden" name="page" value="1" />

          {/* submitting the form triggers our clientLoader */}
          <Button type="submit">Apply filters</Button>
        </Form>
      )}
    </div>
  );
}
