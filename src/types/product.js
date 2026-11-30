
export const PRODUCT_CATEGORIES = [
  "beauty",
  "fragrances",
  "furniture",
  "groceries",
];

export function isValidProduct(product) {
  return (
    product &&
    typeof product.id === "number" &&
    typeof product.title === "string" &&
    typeof product.price === "number" &&
    typeof product.stock === "number"
  );
}
