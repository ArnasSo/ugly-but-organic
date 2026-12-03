import { supabase } from "../lib/supabase";
import { useState } from "react";
import QuantitySelector from "../components/QuantitySelector";
import PickupInfo from "../components/PickupInfo";
import FarmerCard from "../components/FarmerCard";
import { Link } from "react-router";

// fetches an individual product based on the id in the url
export async function clientLoader({ params }) {
  // params contains the dynamic parts of our route
  const productId = params.id;

  const { data, error } = await supabase
    .from("product_listings")

    // only fetch the product information that we use on this page
    .select(
      "id, name, price, unit, available_quantity, image_url, thumbnail_url, description, condition, discount_reason, pickup_location_id"
    )

    // eq() means equal to, we only want the product with the matching id
    .eq("id", productId)

    // single() returns one object instead of an array
    .single();

  if (error) {
    throw new Error(error.message);
  }

  // fetch the pickup location using the pickup_location_id stored in the product
  const { data: pickup, error: pickupError } = await supabase
    .from("pickup_locations")

    // only fetch the information displayed in our pickup section
    .select(
      "name, address, postal_code, city, pickup_hours, instructions"
    )
    .eq("id", data.pickup_location_id)
    .single();

  if (pickupError) {
    throw new Error(pickupError.message);
  }

  // return both objects so we can use them on the product page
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
          <h1 className="text-xl font-bold">{product.name}</h1>

          <p className="text-text-02">{pickup.city}</p>

          {/* pass the quantity and setQuantity so the child component can update our state */}
          <QuantitySelector
            quantity={quantity}
            setQuantity={setQuantity}
            availableQuantity={product.available_quantity}
            unit={product.unit}
          />

          {/* toFixed(2) displays the price with two decimal places */}
          <p className="text-xl font-bold">
            {totalPrice.toFixed(2)} DKK
          </p>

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
          <h2 className="text-lg font-bold">
            Product information
          </h2>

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