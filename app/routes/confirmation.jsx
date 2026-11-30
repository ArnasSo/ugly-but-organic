import { Link } from "react-router";

export default function Confirmation() {
  const reservation = {
    id: "ODD-123456",
    productName: "Organic potatoes",
    image: "/images/products/potatoes.webp",
    quantity: 3,
    unit: "kg",
    totalPrice: 45,
    pickupName: "Farm Shop",
    address: "Examplevej 10, 8600 Silkeborg",
    pickupHours: "10:00-16:00",
    pickupTime: "12:00",
  };

  return (
    <main className="p-4 space-y-6">
      <section className="text-center space-y-3">
        <h1 className="text-xl font-bold">
          Thanks for your reservation!
        </h1>

        <p>Your produce is reserved and will be ready for pickup.</p>

        <p className="text-sm text-text-02">
          Keep your reservation number for collection.
        </p>

        <p className="text-sm text-text-02">
          Preview only - no reservation has been made.
        </p>
      </section>

      {/* reservation number used to identify the order at pickup */}
      <section className="bg-surface border border-border p-4 space-y-2">
        <p>Reservation number</p>

        <p className="text-xl font-bold">{reservation.id}</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">Pickup Details</h2>

        <div>
          <p className="font-semibold">{reservation.pickupName}</p>
          <p>{reservation.address}</p>
        </div>

        <div>
          <p className="font-semibold">Opening hours</p>
          <p>{reservation.pickupHours}</p>
        </div>

        <p>
          Pickup time: <strong>{reservation.pickupTime}</strong>
        </p>
      </section>

      <section className="border-t border-border pt-4 space-y-3">
        <h2 className="text-lg font-bold">Reservation Summary</h2>

        <div className="flex gap-4">
          <img
            src={reservation.image}
            alt={reservation.productName}
            className="w-1/3 aspect-square object-cover"
          />

          <div className="flex-1 space-y-2">
            <h3 className="font-semibold">
              {reservation.productName}
            </h3>

            <p className="text-sm">
              Quantity: {reservation.quantity} {reservation.unit}
            </p>

            <p className="text-xl font-bold text-right">
              {reservation.totalPrice.toFixed(2)} DKK
            </p>
          </div>
        </div>
      </section>

      {/* link takes the user back to the first page of available products */}
      <Link
        to="/browse?page=1"
        className="block bg-primary text-text-inverse text-center rounded-md p-3"
      >
        Continue Browsing
      </Link>
    </main>
  );
}