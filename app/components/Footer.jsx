export default function Footer() {
  return (
    <footer className="bg-primary text-text-inverse px-5 py-8">
      {/* brand introduction */}
      <div className="mb-8">
        <p className="text-xl font-bold">🌱 Oddganic</p>

        <p className="mt-2 text-sm font-normal">
          We connect local farmers and consumers to make organic produce more
          affordable and reduce food waste.
        </p>
      </div>

      {/* footer information */}
      <div className="grid grid-cols-2 gap-6">
        <div>
          <h2 className="mb-3 text-base font-semibold text-secondary">
            Explore
          </h2>

          <ul className="flex flex-col gap-3 text-sm">
            <li>Browse products</li>
            <li>Meet our farmers</li>
            <li>For restaurants</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-base font-semibold text-secondary">
            Information
          </h2>

          <ul className="flex flex-col gap-3 text-sm">
            <li>About us</li>
            <li>How it works</li>
            <li>Contact us</li>
          </ul>
        </div>
      </div>

      {/* legal information */}
      <div className="mt-8 border-t border-white/25 pt-4">
        <div className="flex flex-wrap gap-4 text-xs font-semibold">
          <span>Privacy policy</span>
          <span>Terms & conditions</span>
        </div>

        <p className="mt-3 text-xs font-semibold">© 2026 Oddganic</p>
      </div>
    </footer>
  );
}
