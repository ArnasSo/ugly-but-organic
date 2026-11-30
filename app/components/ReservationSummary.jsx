// receives the selected product and quantity from the reservation page
export default function ReservationSummary({ product, quantity }) {
  // multiply the price per unit by the selected quantity
  const totalPrice = product.price * quantity;

  return (
    <section className="border-t border-border pt-4 space-y-3">
      <h2 className="text-lg font-bold">Reservation Summary</h2>

      <p className="text-sm">
        {product.name} x {quantity} {product.unit}
      </p>

      <div className="flex justify-between gap-2">
        <p>Total pay at pickup</p>

        {/* toFixed(2) formats the price with two decimal places */}
        <p className="font-medium">
          {totalPrice.toFixed(2)} DKK
        </p>
      </div>
    </section>
  );
}