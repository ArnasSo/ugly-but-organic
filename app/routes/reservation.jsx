import { supabase } from "../lib/supabase";
import Input from "../components/Input";
import PickupTimeSelector from "../components/PickupTimeSelector";
import ReservationSummary from "../components/ReservationSummary";
import Button from "../components/Button";
import { useNavigate } from "react-router";

// includes the selected product in the reservation page title
export function meta({ data }) {
  const name = data?.product?.name;

  return [
    {
      title: name ? `Reserve ${name} | Oddganic` : "Reservation | Oddganic",
    },
  ];
}

// fetches the selected product and its pickup location in one request
export async function clientLoader({ params, request }) {
  const productId = params.productId;

  // get the selected quantity from the url
  const url = new URL(request.url);
  const quantity = Number(url.searchParams.get("quantity") || 1);

  const { data: product, error } = await supabase
    .from("product_listings")

    // include the related pickup location instead of making a second request
    .select(
      `
      id,
      name,
      price,
      unit,
      available_quantity,
      image_url,
      thumbnail_url,
      pickup_locations (
        name,
        address,
        postal_code,
        city
      )
    `,
    )
    .eq("id", productId)
    .eq("status", "available")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  // make sure the requested quantity is valid
  if (
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > product.available_quantity
  ) {
    throw new Error("Invalid product quantity");
  }

  // get the pickup location from the nested response
  const pickup = product.pickup_locations;

  if (!pickup) {
    throw new Error("Pickup location not found");
  }

  return { product, pickup, quantity };
}

export default function Reservation({ loaderData }) {
  const { product, pickup, quantity } = loaderData;

  // calculate the total using the price fetched from supabase
  const totalPrice = product.price * quantity;

  // useNavigate allows us to redirect the user after a successful reservation
  const navigate = useNavigate();

  async function handleSubmit(event) {
    // prevent the browser from reloading the page
    event.preventDefault();

    // collect the values from our form inputs
    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const pickupTime = formData.get("pickup_time");

    // trim() removes extra spaces so users cannot submit empty contact details
    if (!name.trim() || !email.trim() || !phone.trim() || !pickupTime) {
      alert("Please fill in all fields.");
      return;
    }

    // rpc() allows us to call a function created in our supabase database
    // the parameter names must match the ones defined in our sql function
    const { data, error } = await supabase.rpc("create_reservation", {
      p_product_id: product.id,
      p_quantity: quantity,
      p_name: name,
      p_email: email,
      p_phone: phone,
      p_pickup_time: pickupTime,
    });

    // stop the submission if supabase returns an error
    if (error) {
      alert(error.message);
      return;
    }

    // data contains the reservation id returned by our database function
    navigate(`/reservation/${data}`);
  }

  return (
    <main className="p-4 space-y-6">
      <h1 tabIndex={-1} className="text-xl font-bold text-center">
        Reservation
      </h1>

      {/* selected product */}
      <section className="flex gap-4 border-b border-border pb-4">
        {/* the image takes up roughly one third of the page width */}
        <img
          src={product.thumbnail_url || product.image_url}
          srcSet={
            product.thumbnail_url
              ? `${product.thumbnail_url} 400w, ${product.image_url} 800w`
              : undefined
          }
          sizes="33vw"
          alt={product.name}
          width={400}
          height={400}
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
        <ReservationSummary product={product} quantity={quantity} />

        <Button type="submit" className="bg-primary text-text-inverse w-full">
          Confirm Reservation
        </Button>
      </form>
    </main>
  );
}
