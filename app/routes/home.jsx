import { Link } from "react-router";

// defines the title shown in the browser tab
export function meta() {
  return [{ title: "Oddganic | Home" }];
}

export default function Home() {
  return (
    <main className="bg-background text-text-01">
      {/* hero section */}
      <section>
        <div className="px-6 py-6">
          <h1 tabIndex={-1} className="text-xl font-bold">
            Odd looks. Organic goodness.
          </h1>

          <p className="mt-2 text-sm font-normal text-text-02">
            Reserve affordable organic produce online and pick up at the next
            farmers' market in Aarhus.
          </p>
        </div>

        <img
          src="/images/home/hero.webp"
          alt="Smiling woman holding peppers in front of a display of peppers"
          className="aspect-3/2 w-full bg-border object-cover"
        />

        <div className="flex justify-center py-5">
          <Link
            to="/browse?page=1"
            className="rounded-md bg-primary px-6 py-3
            text-base font-medium text-text-inverse"
          >
            Start browsing
          </Link>
        </div>
      </section>

      {/* how it works */}
      <section id="how-it-works" className="px-5 py-6">
        <h2 className="text-xl font-bold">How it works</h2>

        <ol className="mt-5 flex flex-col gap-5">
          <li className="flex items-start gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center
            justify-center rounded-full bg-secondary font-semibold"
            >
              1
            </span>

            <div>
              <h3 className="text-base font-semibold">Find your produce</h3>
              <p className="mt-1 text-sm text-text-02">
                Browse seasonal organic produce from local farms.
              </p>
            </div>
          </li>

          <li className="flex items-start gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center
            justify-center rounded-full bg-secondary font-semibold"
            >
              2
            </span>

            <div>
              <h3 className="text-base font-semibold">Reserve online</h3>
              <p className="mt-1 text-sm text-text-02">
                Choose your products and preferred pickup time.
              </p>
            </div>
          </li>

          <li className="flex items-start gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center
            justify-center rounded-full bg-secondary font-semibold"
            >
              3
            </span>

            <div>
              <h3 className="text-base font-semibold">Pick up and pay</h3>
              <p className="mt-1 text-sm text-text-02">
                Collect your order and pay the farmer directly at the market.
              </p>
            </div>
          </li>
        </ol>
      </section>

      {/* restaurant banner */}
      <section className="px-4 py-6">
        <div className="rounded-lg bg-primary p-5 text-text-inverse">
          <p className="text-xs font-semibold uppercase">For restaurants</p>

          <h2 className="mt-2 text-xl font-bold">
            From local farms to your kitchen.
          </h2>

          <p className="mt-2 text-sm font-normal">
            Get affordable organic produce in bulk and arrange regular orders
            directly with local farmers.
          </p>

          {/* link to the restaurant page */}
          <Link
            to="/restaurants"
            aria-label="Explore organic produce for restaurants"
            className="mt-4 block rounded-md focus-visible:outline-white"
          >
            <img
              src="/images/home/restaurant.webp"
              alt="Chef plating beetroot with plates of rocket salad nearby"
              loading="lazy"
              className="aspect-video w-full rounded-md bg-white/10 object-cover"
            />
          </Link>

          <Link
            to="/restaurants"
            className="mt-4 block w-full rounded-md bg-secondary px-4 py-3
    text-center text-sm font-medium text-text-01
    focus-visible:outline-white"
          >
            Find local organic suppliers
          </Link>
        </div>
      </section>
    </main>
  );
}
