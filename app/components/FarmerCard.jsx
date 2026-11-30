// displays example farmer information for our prototype
export default function FarmerCard() {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-bold">Meet the farmer</h2>

      <div className="border border-border rounded-md bg-surface p-4 space-y-2">
        <h3 className="font-semibold">Local organic farm</h3>

        <p className="text-sm text-text-02">
          We grow seasonal organic produce and believe that
          vegetables should not go to waste just because they
          look a little different.
        </p>
      </div>
    </section>
  );
}