import { supabase } from "../lib/supabase";
import Input from "../components/Input";
import PickupTimeSelector from "../components/PickupTimeSelector";
import ReservationSummary from "../components/ReservationSummary";
import Button from "../components/Button";

// fetches the selected product and its pickup information
export async function clientLoader({ params, request }) {
  // productId comes from our dynamic route reserve/:productId
  const productId = params.productId;

  // get the quantity from the url and convert it from a string to a number
  const url = new URL(request.url);
  const quantity = Number(url.searchParams.get("quantity") || 1);

  const { data: product, error } = await supabase
    .from("product_listings")
    .select("*")
    .eq("id", productId)
    .eq("status", "available")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  // check that the quantity is a whole number and within available stock
  if (
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > product.available_quantity
  ) {
    throw new Error("Invalid product quantity");
  }

  // get the pickup location associated with the selected product
  const { data: pickup, error: pickupError } = await supabase
    .from("pickup_locations")
    .select("*")
    .eq("id", product.pickup_location_id)
    .single();

  if (pickupError) {
    throw new Error(pickupError.message);
  }

  return { product, pickup, quantity };
}

export default function Reservation({ loaderData }) {
  const { product, pickup, quantity } = loaderData;

  // calculate the total using the price fetched from supabase
  const totalPrice = product.price * quantity;

  function handleSubmit(event) {
    // preventDefault stops the browser from reloading the page
    event.preventDefault();

    // FormData collects the values from the inputs inside our form
    const formData = new FormData(event.currentTarget);

    // get() retrieves an input value based on its name attribute
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const pickupTime = formData.get("pickup_time");

    // check that the user has filled in all contact details
    if (!name.trim() || !email.trim() || !phone.trim() || !pickupTime) {
      alert("Please fill in all fields.");
      return;
    }

    alert("Form completed successfully.");
  }

  return (
    <main className="p-4 space-y-6">
      <h1 className="text-xl font-bold text-center">Reservation</h1>

      {/* selected product */}
      <section className="flex gap-4 border-b border-border pb-4">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-1/3 aspect-square object-cover"
        />

        <div className="flex-1 space-y-2">
          <h2 className="font-bold">{product.name}</h2>

          <p className="text-sm">
            Quantity: {quantity} {product.unit}
          </p>

          <p className="text-xl font-bold text-right">
            {totalPrice.toFixed(2)} DKK
          </p>
        </div>
      </section>

      {/* collection address associated with the product */}
      <section className="space-y-2">
        <h2 className="text-lg font-bold">Pickup Details</h2>

        <p className="font-medium">{pickup.name}</p>

        <p>
          {pickup.address}, {pickup.postal_code} {pickup.city}
        </p>
      </section>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <section className="space-y-3">
          <h2 className="text-lg font-bold">Contact details</h2>

          <p className="text-sm text-text-02">
            Enter your contact details for your reservation.
          </p>

          {/* name identifies each input when we retrieve the submitted form data */}
          <Input
            label="Full name"
            name="name"
            placeholder="Enter your full name"
          />

          {/* email type allows the browser to check the email format */}
          <Input
            label="Email address"
            name="email"
            type="email"
            placeholder="Enter your email"
          />

          {/* tel displays a phone-friendly keyboard on mobile devices */}
          <Input
            label="Phone number"
            name="phone"
            type="tel"
            placeholder="Enter your phone number"
          />
        </section>

        <PickupTimeSelector />

        {/* reuse the product and quantity fetched through clientLoader */}
        <ReservationSummary
          product={product}
          quantity={quantity}
        />

        <Button
          type="submit"
          className="bg-primary text-text-inverse w-full"
        >
          Confirm Reservation
        </Button>
      </form>
    </main>
  );
}