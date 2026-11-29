import { index, route } from "@react-router/dev/routes";

// routes based on application skeleton plan
export default [
  index("routes/home.jsx"),
  route("browse", "routes/browse.jsx"),
  route("product/:id", "routes/product.jsx"),
  route("reserve/:productId", "routes/reservation.jsx"),
  route("reservation/:id", "routes/confirmation.jsx"),
];