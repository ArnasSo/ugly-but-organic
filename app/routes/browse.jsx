import { Link } from "react-router";
import { supabase } from "../lib/supabase";
import ProductList from "../components/ProductList";

// how many products we want to display on each page
const productsPerPage = 6;

// clientLoader fetches data on the client before rendering the browse page
export async function clientLoader({ request }) {
  // get the current url so we can access the page parameter
  const url = new URL(request.url);

  // convert the page parameter to a number, default to page 1
  const pageNumber = Number(url.searchParams.get("page"));
  const page = Number.isSafeInteger(pageNumber) && pageNumber > 0
    ? pageNumber
    : 1;

  // calculate which products to fetch based on the current page
  const from = (page - 1) * productsPerPage;
  const to = from + productsPerPage - 1;

  // count gives us the total number of matching products
  // we need this to calculate how many pages we have
  const { data, error, count } = await supabase
    .from("product_listings")
    .select("*", { count: "exact" })
    .eq("status", "available")

    // gt() means greater than, we only want products with more than 0 in stock
    .gt("available_quantity", 0)

    // keep the products in a consistent order when switching pages
    .order("id")

    // range() fetches products between two indexes
    .range(from, to);

  if (error) {
    throw new Error(error.message);
  }

  // ceil() rounds up so remaining products get their own page
  const totalPages = Math.ceil(count / productsPerPage);

  // return everything we need to display products and pagination
  return { products: data, page, totalPages, count };
}

export default function Browse({ loaderData }) {
  const { products, page, totalPages, count } = loaderData;

  return (
    <main className="p-4 space-y-4">
      <h1 className="text-2xl font-bold">Browse products</h1>

      {/* displays the total number of available products */}
      <p>{count} products</p>

      <ProductList products={products} />

      {/* only display pagination if we have more than one page */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4">

          {/* only show previous if we are not on the first page */}
          {page > 1 && (
            <Link to={`?page=${page - 1}`}>
              Previous
            </Link>
          )}

          <span>
            {page} / {totalPages}
          </span>

          {/* only show next if there are more pages */}
          {page < totalPages && (
            <Link to={`?page=${page + 1}`}>
              Next
            </Link>
          )}

        </div>
      )}
    </main>
  );
}