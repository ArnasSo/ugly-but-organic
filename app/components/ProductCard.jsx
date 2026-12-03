import { Link } from "react-router";

// receives a single product from ProductList
export default function ProductCard({ product }) {
  return (
    <article className="border rounded-md p-2">
      <img
        src={product.thumbnail_url || product.image_url}
        alt={product.name}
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
      <Link
        to={`/product/${product.id}`}
        className="block bg-primary text-white text-center rounded-md p-2"
      >
        Select
      </Link>
    </article>
  );
}
