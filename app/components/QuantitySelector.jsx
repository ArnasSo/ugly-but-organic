// receives the selected quantity, available stock and unit from the product page
export default function QuantitySelector({
  quantity,
  setQuantity,
  availableQuantity,
  unit,
}) {
  return (
    <div className="space-y-2">
      <p>Quantity</p>

      <div className="flex items-center gap-3">
        <div className="flex items-center border border-border rounded-full">

          {/* decrease quantity by 1, but dont allow less than 1 */}
          <button
            type="button"
            onClick={() => setQuantity(quantity - 1)}
            disabled={quantity <= 1}
            className="px-4 py-2 disabled:opacity-50"
          >
            -
          </button>

          <span>{quantity}</span>

          {/* increase quantity by 1, but dont exceed available stock */}
          <button
            type="button"
            onClick={() => setQuantity(quantity + 1)}
            disabled={quantity + 1 > availableQuantity}
            className="px-4 py-2 disabled:opacity-50"
          >
            +
          </button>

        </div>

        <span>{quantity} {unit}</span>
      </div>
    </div>
  );
}