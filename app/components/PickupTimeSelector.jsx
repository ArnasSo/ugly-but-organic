import { pickupTimes } from "../lib/reservationValidation";

export default function PickupTimeSelector({
  error,
  onChange,
}) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-bold">
        Preferred Pickup Time
      </h2>

      <p
        id="pickup-time-description"
        className="text-sm text-text-02"
      >
        Select an approximate time so the farmer can prepare your order.
      </p>

      {/* include the error message in the group description when needed */}
      <fieldset
        aria-describedby={
          error
            ? "pickup-time-description pickup_time-error"
            : "pickup-time-description"
        }
      >
        <legend className="sr-only">
          Preferred Pickup Time (required)
        </legend>

        <div className="grid grid-cols-4 gap-2">
          {pickupTimes.map((time, index) => (
            <label key={time} className="cursor-pointer">

              {/* give the first radio an id so we can focus it after validation */}
              <input
                id={
                  index === 0
                    ? "pickup_time"
                    : `pickup-time-${index}`
                }
                type="radio"
                name="pickup_time"
                value={time}
                required
                onChange={onChange}
                aria-invalid={error ? true : undefined}
                aria-describedby={
                  error ? "pickup_time-error" : undefined
                }
                className="peer sr-only"
              />

              {/* preserve native radio behaviour and visible keyboard focus */}
              <span
                className={`block border rounded-lg
                  bg-surface py-3 text-center text-sm
                  peer-checked:bg-primary
                  peer-checked:border-primary
                  peer-checked:text-text-inverse
                  peer-focus-visible:outline-2
                  peer-focus-visible:outline-offset-2
                  peer-focus-visible:outline-focus
                  ${error ? "border-error" : "border-control-border"}`}
              >
                {time}
              </span>

            </label>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite">
        {error && (
          <p
            id="pickup_time-error"
            className="text-sm text-error"
          >
            Error: {error}
          </p>
        )}
      </div>
    </section>
  );
}