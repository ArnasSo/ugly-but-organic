// receives the pickup location from the product page
export default function PickupInfo({ pickup }) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-bold">Pickup information</h2>

      <p className="font-medium">{pickup.name}</p>

      <p>
        {pickup.address}, {pickup.postal_code} {pickup.city}
      </p>

      <p>Opening hours: {pickup.pickup_hours}</p>

      <p>{pickup.instructions}</p>
    </section>
  );
}