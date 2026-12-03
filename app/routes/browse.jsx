import { Link } from "react-router";
import { supabase } from "../lib/supabase";
import ProductList from "../components/ProductList";
import ProductFilters from "../components/ProductFilters";
import SearchBar from "../components/SearchBar";

// how many products we want to display on each page
const productsPerPage = 6;

// clientLoader fetches data on the client before rendering the browse page
export async function clientLoader({ request }) {
  const url = new URL(request.url);

  // get the selected category from the url, default to all products
  const category = url.searchParams.get("category") || "";

  // get the search term from the url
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
      { count: "exact" }
    )
    .eq("status", "available")

    // gt() means greater than, we only want products with more than 0 in stock
    .gt("available_quantity", 0);

  // if a category is selected, add another condition to our query
  // eq() means equal to, so only products from that category will be fetched
  if (category) {
    query = query.eq("category", category);
  }

  // filter products by name
  if (search) {
    query = query.ilike("name", `%${search}%`);
  }

  // execute the query after adding all our filtering conditions
  const { data, error, count } = await query
    .order("id")

    // range() limits how many products we fetch for the current page
    .range(from, to);

  if (error) {
    throw new Error(error.message);
  }

  // ceil() rounds up so remaining products get their own page
  const totalPages = Math.ceil(count / productsPerPage);

  // return the products, pagination information and selected category
  return { products: data, page, totalPages, count, category, search };
}

export default function Browse({ loaderData }) {
  const { products, page, totalPages, count, category, search } = loaderData;

  return (
    <main className="p-4 space-y-4">
      <SearchBar search={search} category={category} />

      <div className="flex items-start justify-between gap-4">
        <p>{count} products</p>

        <ProductFilters category={category} />
      </div>

      <ProductList products={products} />

      {/* only display pagination if we have more than one page */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4">
          {/* keep the selected category when switching pages */}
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