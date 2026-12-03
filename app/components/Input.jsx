export default function Input({
  placeholder,
  variant = "default",
  type = "text",
  label,
  name,
  defaultValue,
}) {
  return (
    <div className="flex w-full flex-col gap-1">
      {/* input label */}
      {label && (
        <label htmlFor={name} className="text-xs font-semibold text-text-01">
          {label}
        </label>
      )}

      {/* focus-within applies the outline when the input inside receives focus */}
      <div
        className={`flex items-center gap-2 border border-control-border
          bg-surface px-3
          focus-within:outline-2
          focus-within:outline-offset-3
          focus-within:outline-focus
          ${variant === "search" ? "rounded-md" : "rounded-xl"}`}
      >
        {variant === "search" && (
          <img src="/tabler_search.svg" alt="" className="h-6 w-6" />
        )}

        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          aria-label={label ? undefined : placeholder}
          defaultValue={defaultValue}
          className="w-full min-w-0 bg-transparent py-3
          text-sm font-normal text-text-01
          placeholder:text-text-03 outline-none"
        />
      </div>
    </div>
  );
}
