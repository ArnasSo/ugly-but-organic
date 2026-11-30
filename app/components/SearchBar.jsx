import Input from "./Input";

export default function SearchBar() {
  return (
    <section className="px-8 py-6">
      <h1 className="text-xl font-bold text-text-01">
        Odd looks. Organic goodness.
      </h1>

      <p className="mt-2 text-sm font-normal text-text-02">
        Reserve affordable organic produce online and pick up at the next
        farmers’ market in Aarhus.
      </p>

      <div className="mt-5">
        <Input
          variant="search"
          type="search"
          name="search"
          placeholder="Find fresh products by name"
        />
      </div>
    </section>
  );
}
