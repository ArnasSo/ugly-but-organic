import { supabase } from "../lib/supabase";

// fetches an individual product based on the id in the url
export async function clientLoader({ params }) {
  // params contains the dynamic parts of our route
  // we use params.id because our route is product/:id
  const productId = params.id;

  const { data, error } = await supabase
    .from("product_listings")
    .select("*")

    // eq() means equal to, we only want the product with the matching id
    .eq("id", productId)

    // single() returns one object instead of an array
    // we use it because we only need one product on this page
    .single();

  if (error) {
    throw new Error(error.message);
  }

  // return the fetched product so we can access it through loaderData
  return { product: data };
}

export default function Product({ loaderData }) {
  const { product } = loaderData;

  return (
    <main>
      <img
        src={product.image_url}
        alt={product.name}
        className="w-full aspect-[3/2] object-cover"
      />

      <div className="p-4 space-y-6">

        {/* main product details */}
        <section className="space-y-2">
          <h1 className="text-xl font-bold">{product.name}</h1>

          {/* location will be added when we fetch pickup information */}

          {/* quantity selector will be added in the next step */}

          <p className="text-xl font-bold">
            {product.price} DKK
          </p>

          {/* reservation link will be added after quantity selection */}
        </section>

        {/* general benefits of purchasing through our app */}
        <section>
          <ul className="space-y-2 text-sm">
            <li>✓ Buy directly from local sellers</li>
            <li>✓ Save money while reducing food waste</li>
            <li>✓ No need to pay now. Pay at pickup</li>
          </ul>
        </section>

        {/* product information fetched from supabase */}
        <section className="space-y-2">
          <h2 className="text-lg font-bold">
            Product information
          </h2>

          <ul className="list-disc pl-5">
            <li>{product.description}</li>
            <li>Condition: {product.condition}</li>
            <li>Discount reason: {product.discount_reason}</li>
          </ul>
        </section>

        {/* pickup information component will go here */}

        {/* farmer card component will go here */}

      </div>
    </main>
  );
}