import ProductCard from "./ProductCard";

// receives the products from the browse page
export default function ProductList({ products }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      {/* creates a product card for each product in the array */}
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          index={index}
        />
      ))}
    </div>
  );
}