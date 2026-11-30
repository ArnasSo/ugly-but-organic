import { supabase } from "../lib/supabase";
import ProductList from "../components/ProductList";

// clientLoader fetches data on the client before rendering the browse page
export async function clientLoader() {
  // destructuring the response from supabase into data and error
  const { data, error } = await supabase
    .from("product_listings")

    .select("*")

    .eq("status", "available")

    // gt() means greater than, we only wnt products with more than 0 in stock
    .gt("available_quantity", 0);

  if (error) {
    throw new Error(error.message);
  }

  // return an obejct containing the products so we can access them throught loaderData
  return { products: data };
}

export default function Browse({ loaderData }) {
  const { products } = loaderData;

  return (
    <main className="p-4 space-y-4">
      <h1 className="text-2xl font-bold">Browse products</h1>

      {/* displays how many products are currently available */}
      <p>{products.length} products</p>

      <ProductList products={products} />
    </main>
  );
}