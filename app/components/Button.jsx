export default function Button({
  children,
  // type allows us to reuse the button for form submissions
  type = "button",
  onClick,
  // disabled can be used when a product is out of stock
  disabled = false,
  // className allows us to change the styling when needed
  className = "bg-primary text-white",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`min-h-11 px-4 py-2 rounded-md font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  );
}