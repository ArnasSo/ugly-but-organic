import { Link } from "react-router";
import { supabase } from "../lib/supabase";
import ProductList from "../components/ProductList";
import ProductFilters from "../components/ProductFilters";
import SearchBar from "../components/SearchBar";

// // defines the title for the product catalogue
// export function meta() {
//   return [{ title: "Browse products | Oddganic" }];
// }

// how many products we want to display on each page
const productsPerPage = 6;

// clientLoader fetches data on the client before rendering the browse page
export async function clientLoader({ request }) {
  const url = new URL(request.url);

  // get the selected category from the url, default to all products
  const category = url.searchParams.get("category") || "";

  // get the search term and remove unnecessary spaces
  const search = url.searchParams.get("search")?.trim() || "";

  // convert the page parameter to a number, default to page 1
  const pageNumber = Number(url.searchParams.get("page"));

  const page =
    Number.isSafeInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;

  // calculate which products to fetch based on the current page
  const from = (page - 1) * productsPerPage;
  const to = from + productsPerPage - 1;

  // prepare the query without executing it yet
  let query = supabase
    .from("product_listings")

    // only fetch the columns that our product cards need
    // count is still needed for pagination and the total product count
    .select(
      "id, name, price, unit, available_quantity, image_url, thumbnail_url",
      { count: "exact" },
    )
    .eq("status", "available")

    // gt() means greater than, only fetch products with stock available
    .gt("available_quantity", 0);

  // if a category is selected, add another condition to our query
  if (category) {
    query = query.eq("category", category);
  }

  // ilike() searches by product name without being case sensitive
  // the percentage signs allow matches anywhere in the product name
  if (search) {
    query = query.ilike("name", `%${search}%`);
  }

  // execute the query after adding all our filtering conditions
  const { data, error, count } = await query
    .order("id")

    // range() limits how many products we fetch for the current page
    .range(from, to)

    // allow outdated requests to be cancelled during navigation
    .abortSignal(request.signal);

  if (error) {
    throw new Error(error.message);
  }

  // ceil() rounds up so remaining products get their own page
  const totalPages = Math.ceil(count / productsPerPage);

  return {
    products: data,
    page,
    totalPages,
    count,
    category,
    search,
  };
}

export default function Browse({ loaderData }) {
  const { products, page, totalPages, count, category, search } = loaderData;

  return (
    <main className="p-4 space-y-4">
      <SearchBar search={search} category={category} />

      <div className="flex items-start justify-between gap-4">
        {/* status announces updated results without moving keyboard focus */}
        <p role="status" aria-atomic="true">
          {count === 1 ? "1 product" : `${count} products`}
        </p>

        {/* pass both values so filtering does not reset the search */}
        <ProductFilters category={category} search={search} />
      </div>

      {/* show a message instead of an empty product list */}
      {products.length === 0 ? (
        <p className="py-6 text-center text-text-02">
          No products found. Try another search or category.
        </p>
      ) : (
        <ProductList products={products} />
      )}

      {/* only display pagination if we have more than one page */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4">
          {/* preserve search and category when switching pages */}
          {page > 1 && (
            <Link
              to={`?page=${page - 1}&category=${encodeURIComponent(category)}&search=${encodeURIComponent(search)}`}
            >
              Previous
            </Link>
          )}

          <span>
            {page} / {totalPages}
          </span>

          {page < totalPages && (
            <Link
              to={`?page=${page + 1}&category=${encodeURIComponent(category)}&search=${encodeURIComponent(search)}`}
            >
              Next
            </Link>
          )}
        </div>
      )}
    </main>
  );
}
