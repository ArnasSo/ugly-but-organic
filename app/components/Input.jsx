export default function Input({
  placeholder,
  variant = "default",
  type = "text",
  label,
  name,
  defaultValue,
  error,
  required = false,
  autoComplete,
  onBlur,
  onChange,
}) {
  return (
    <div className="flex w-full flex-col gap-1">
      {/* htmlFor connects the label to its input */}
      {label && (
        <label
          htmlFor={name}
          className="text-xs font-semibold text-text-01"
        >
          {label}
          {required && " (required)"}
        </label>
      )}

      {/* change the border colour when the field contains an error */}
      <div
        className={`flex items-center gap-2 border
          bg-surface px-3
          focus-within:outline-2
          focus-within:outline-offset-3
          focus-within:outline-focus
          ${error ? "border-error" : "border-control-border"}
          ${variant === "search" ? "rounded-md" : "rounded-xl"}`}
      >
        {variant === "search" && (
          <img
            src="/tabler_search.svg"
            alt=""
            className="h-6 w-6"
          />
        )}

        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          aria-label={label ? undefined : placeholder}
          defaultValue={defaultValue}
          required={required}
          autoComplete={autoComplete}
          onBlur={onBlur}
          onChange={onChange}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            error ? `${name}-error` : undefined
          }
          className="w-full min-w-0 bg-transparent py-3
            text-sm font-normal text-text-01
            placeholder:text-text-03 outline-none"
        />
      </div>

      {/* aria-describedby connects the error message to the input */}
      <div aria-live="polite">
        {error && (
          <p
            id={`${name}-error`}
            className="text-sm text-error"
          >
            Error: {error}
          </p>
        )}
      </div>
    </div>
  );
}