// receives the selected quantity, available stock and unit from the product page
export default function QuantitySelector({
  quantity,
  setQuantity,
  availableQuantity,
  unit,
}) {
  return (
    <div className="space-y-2">
      {/* the id connects this text to the quantity control group */}
      <p id="quantity-label">Quantity</p>

      <div
        role="group"
        aria-labelledby="quantity-label"
        className="flex items-center gap-3"
      >
        <div className="flex items-center border border-border rounded-full">
          {/* decrease quantity by 1, but dont allow less than 1 */}
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity(quantity - 1)}
            disabled={quantity <= 1}
            className="px-4 py-2 disabled:opacity-50"
          >
            -
          </button>

          <span aria-hidden="true">{quantity}</span>

          {/* increase quantity by 1, but dont exceed available stock */}
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity(quantity + 1)}
            disabled={quantity + 1 > availableQuantity}
            className="px-4 py-2 disabled:opacity-50"
          >
            +
          </button>
        </div>

        {/* status announces the updated quantity without moving focus */}
        <span role="status" aria-atomic="true">
          {quantity} {unit}
        </span>
      </div>
    </div>
  );
}
