import { Link } from "react-router";
import { supabase } from "../lib/supabase";

// defines the title for the reservation details page
export function meta() {
  return [{ title: "Reservation details | Oddganic" }];
}

// fetches the reservation using the id from the url
export async function clientLoader({ params }) {
  // rpc() calls our database function and returns the reservation details
  const { data, error } = await supabase.rpc("get_reservation", {
    p_reservation_id: params.id,
  });

  if (error) {
    throw new Error(error.message);
  }

  // check if a reservation with this id actually exists
  if (!data) {
    throw new Error("Reservation not found");
  }

  return { reservation: data };
}

export default function Confirmation({ loaderData }) {
  const { reservation } = loaderData;

  return (
    <main className="p-4 space-y-6">
      <section className="text-center space-y-3">
        <h1 tabIndex={-1} className="text-xl font-bold">
          {reservation.status === "confirmed"
            ? "Thanks for your reservation!"
            : "Reservation details"}
        </h1>

        <p>Reservation status: {reservation.status}</p>

        <p className="text-sm text-text-02">
          Keep your reservation number for collection.
        </p>
      </section>

      {/* reservation number used to identify the order at pickup */}
      <section className="bg-surface border border-border p-4 space-y-2">
        <p>Reservation number</p>

        <p className="font-bold break-all">{reservation.id}</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">Pickup Details</h2>

        <div>
          <p className="font-semibold">{reservation.pickup_name}</p>

          <p>
            {reservation.address}, {reservation.postal_code} {reservation.city}
          </p>
        </div>

        <div>
          <p className="font-semibold">Opening hours</p>
          <p>{reservation.pickup_hours}</p>
        </div>

        {/* slice(0, 5) removes the seconds from the pickup time */}
        <p>
          Pickup time: <strong>{reservation.pickup_time?.slice(0, 5)}</strong>
        </p>
      </section>

      <section className="border-t border-border pt-4 space-y-3">
        <h2 className="text-lg font-bold">Reservation Summary</h2>

        <div className="flex gap-4">
          {/* use the thumbnail when a smaller image is enough */}
          <img
            src={reservation.thumbnail_url || reservation.image_url}
            srcSet={
              reservation.thumbnail_url
                ? `${reservation.thumbnail_url} 400w, ${reservation.image_url} 800w`
                : undefined
            }
            sizes="33vw"
            alt={reservation.product_name}
            width={400}
            height={400}
            className="w-1/3 aspect-square object-cover"
          />

          <div className="flex-1 space-y-2">
            <h3 className="font-semibold">{reservation.product_name}</h3>

            <p className="text-sm">
              Quantity: {reservation.quantity} {reservation.unit}
            </p>

            {/* use the saved reservation price instead of recalculating it */}
            <p className="text-xl font-bold text-right">
              {Number(reservation.total_price).toFixed(2)} DKK
            </p>
          </div>
        </div>
      </section>

      <Link
        to="/browse?page=1"
        className="block bg-primary text-text-inverse text-center rounded-md p-3"
      >
        Continue Browsing
      </Link>
    </main>
  );
}
