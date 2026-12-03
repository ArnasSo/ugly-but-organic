import { supabase } from "../lib/supabase";
import { useState } from "react";
import QuantitySelector from "../components/QuantitySelector";
import PickupInfo from "../components/PickupInfo";
import FarmerCard from "../components/FarmerCard";
import { Link } from "react-router";

// uses the product returned by our loader to create a descriptive page title
export function meta({ loaderData }) {
  const name = loaderData?.product?.name || "Product details";

  return [{ title: `${name} | Oddganic` }];
}

// fetches the product and its pickup location in one request
export async function clientLoader({ params }) {
  const productId = params.id;

  const { data, error } = await supabase
    .from("product_listings")

    // fetch product information and include its related pickup location
    .select(
      `
      id,
      name,
      price,
      unit,
      available_quantity,
      image_url,
      thumbnail_url,
      description,
      condition,
      discount_reason,
      pickup_locations (
        name,
        address,
        postal_code,
        city,
        pickup_hours,
        instructions
      )
    `,
    )
    .eq("id", productId)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  // supabase returns the related pickup location inside the product object
  const pickup = data.pickup_locations;

  if (!pickup) {
    throw new Error("Pickup location not found");
  }

  // keep the same return structure so our jsx does not need to change
  return { product: data, pickup };
}

export default function Product({ loaderData }) {
  const { product, pickup } = loaderData;

  // useState stores the selected quantity, starting with 1
  const [quantity, setQuantity] = useState(1);

  // calculate the total price based on the selected quantity
  const totalPrice = product.price * quantity;

  return (
    <main>
      {/* the image takes up the full page width, so we use 100vw */}
      <img
        src={product.image_url}
        srcSet={
          product.thumbnail_url
            ? `${product.thumbnail_url} 400w, ${product.image_url} 800w`
            : undefined
        }
        sizes="100vw"
        alt={product.name}
        className="w-full aspect-[3/2] object-cover"
      />

      <div className="p-4 space-y-6">
        {/* main product details */}
        <section className="space-y-2">
          <h1 tabIndex={-1} className="text-xl font-bold">
            {product.name}
          </h1>

          <p className="text-text-02">{pickup.city}</p>

          {/* pass the quantity and setQuantity so the child component can update our state */}
          <QuantitySelector
            quantity={quantity}
            setQuantity={setQuantity}
            availableQuantity={product.available_quantity}
            unit={product.unit}
          />

          {/* toFixed(2) displays the price with two decimal places */}
          <p className="text-xl font-bold">{totalPrice.toFixed(2)} DKK</p>

          {/* pass the product id and selected quantity through the url */}
          <Link
            to={`/reserve/${product.id}?quantity=${quantity}`}
            className="inline-block bg-primary text-text-inverse rounded-md px-4 py-3"
          >
            Reserve for pickup
          </Link>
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
          <h2 className="text-lg font-bold">Product information</h2>

          <ul className="list-disc pl-5">
            <li>{product.description}</li>
            <li>Condition: {product.condition}</li>
            <li>Discount reason: {product.discount_reason}</li>
          </ul>
        </section>

        <PickupInfo pickup={pickup} />

        <FarmerCard />
      </div>
    </main>
  );
}
