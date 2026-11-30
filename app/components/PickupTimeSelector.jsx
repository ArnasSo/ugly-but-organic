export default function PickupTimeSelector() {
  // available pickup times stored in an array so we can use map()
  const pickupTimes = [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
  ];

  return (
    <section className="space-y-2">
      <h2 className="text-lg font-bold">Preferred Pickup Time</h2>

      <p className="text-sm text-text-02">
        Select an approximate time so the farmer can prepare your order.
      </p>

      <div className="grid grid-cols-4 gap-2">
        {/* map() creates a selectable option for each time in our array */}
        {pickupTimes.map((time) => (
          <label key={time} className="cursor-pointer">

            {/* radio inputs with the same name only allow one selection */}
            <input
              type="radio"
              name="pickup_time"
              value={time}
              required
              className="peer sr-only"
            />

            {/* peer-checked changes the styling when the radio is selected */}
            <span className="block border border-text-03 rounded-lg bg-surface py-3 text-center text-sm peer-checked:bg-primary peer-checked:text-text-inverse">
              {time}
            </span>
          </label>
        ))}
      </div>
    </section>
  );
}