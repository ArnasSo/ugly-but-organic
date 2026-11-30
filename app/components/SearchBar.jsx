import Input from "./Input";
import { Form, useSubmit } from "react-router";

export default function SearchBar({ search, category }) {
  const submit = useSubmit();
  return (
    <section className="px-8 py-6">
      <h1 className="text-xl font-bold text-text-01">
        Odd looks. Organic goodness.
      </h1>
      <p className="mt-2 text-sm font-normal text-text-02">
        Reserve affordable organic produce online and pick up at the next
        farmers’ market in Aarhus.
      </p>
      <Form
        method="get"
        action="/browse"
        className="mt-5"
        onChange={(event) => submit(event.currentTarget, { replace: true })}
      >
        <Input
          variant="search"
          type="search"
          name="search"
          placeholder="Find fresh products by name"
          defaultValue={search}
        />

        <input type="hidden" name="page" value="1" />
        <input type="hidden" name="category" value={category} />
      </Form>{" "}
    </section>
  );
}
4;
