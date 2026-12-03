import { Link } from "react-router";

// receives a single product and its position from ProductList
export default function ProductCard({ product, index }) {
  return (
    <article className="border rounded-md p-2">
      {/* srcSet gives the browser two image resolutions to choose from */}
      {/* sizes describes how much space the image takes on different screens */}
      <img
        src={product.thumbnail_url || product.image_url}
        srcSet={
          product.thumbnail_url
            ? `${product.thumbnail_url} 400w, ${product.image_url} 800w`
            : undefined
        }
        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
        loading={index < 4 ? "eager" : "lazy"}
        alt={product.name}
        width={400}
        height={400}
        className="w-full aspect-square object-cover"
      />

      <h2 className="font-medium">{product.name}</h2>

      <p>
        {product.price} DKK / {product.unit}
      </p>

      <p>
        Available: {product.available_quantity} {product.unit}
      </p>

      {/* uses the product id to open its individual details page */}
      {/* aria-label tells screen reader users which product they are selecting */}
      <Link
        to={`/product/${product.id}`}
        aria-label={`Select ${product.name}`}
        className="block bg-primary text-white text-center rounded-md p-2"
      >
        Select
      </Link>
    </article>
  );
}
