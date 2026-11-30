
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { useProducts, useCategories } from "@/hooks/useProducts";
import { useCompareStore } from "@/store/compareStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/utils/formatPrice";

export default function ProductsPage() {
  const { data, isLoading, isError, refetch } = useProducts(100);
  const { data: categories } = useCategories();

  const addToCompare = useCompareStore((state) => state.addToCompare);
  const compareItems = useCompareStore((state) => state.items);

  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const wishlistItems = useWishlistStore((state) => state.items);

  const addToCart = useCartStore((state) => state.addToCart);
  const cartItems = useCartStore((state) => state.items);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  const filteredProducts = useMemo(() => {
    let products = [...(data?.products || [])];

    if (selectedCategory !== "all") {
      products = products.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (sortBy === "low-high") {
      products.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-low") {
      products.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      products.sort((a, b) => b.rating - a.rating);
    }

    return products;
  }, [data, selectedCategory, sortBy]);

  if (isLoading) {
    return <p className="p-10 text-center">Loading products...</p>;
  }

  if (isError) {
    return (
      <div className="p-10 text-center">
        <p>Unable to load products.</p>
        <button
          onClick={() => refetch()}
          className="mt-4 rounded bg-indigo-600 px-4 py-2 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-bold">All Products</h1>

          <Link
            href="/compare"
            className="rounded-lg bg-indigo-600 px-5 py-2 text-white"
          >
            Compare ({compareItems.length})
          </Link>
        </div>

        <div className="mb-8 flex flex-wrap gap-4">
          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className="rounded-lg border bg-white px-4 py-2"
          >
            <option value="all">All Categories</option>
            {(categories || []).map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="rounded-lg border bg-white px-4 py-2"
          >
            <option value="default">Default Sorting</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>

          <button
            onClick={() => {
              setSelectedCategory("all");
              setSortBy("default");
            }}
            className="rounded-lg border bg-white px-4 py-2"
          >
            Clear Filters
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistItems.some(
              (item) => item.id === product.id
            );

            const isCompared = compareItems.some(
              (item) => item.id === product.id
            );

            const cartItem = cartItems.find(
              (item) => item.id === product.id
            );

            const isOutOfStock = product.stock <= 0;
            const isAtStockLimit =
              cartItem && cartItem.quantity >= product.stock;

            return (
              <div
                key={product.id}
                className="relative rounded-xl border bg-white p-4 shadow-sm transition hover:shadow-lg"
              >
                <button
                  onClick={() => toggleWishlist(product)}
                  aria-label={
                    isWishlisted
                      ? `Remove ${product.title} from wishlist`
                      : `Add ${product.title} to wishlist`
                  }
                  aria-pressed={isWishlisted}
                  className="absolute right-6 top-6 z-10 rounded-full bg-white p-2 shadow hover:bg-red-50"
                >
                  <Heart
                    className={`h-5 w-5 ${
                      isWishlisted
                        ? "fill-red-500 text-red-500"
                        : "text-gray-600"
                    }`}
                  />
                </button>

                <Link href={`/products/${product.id}`}>
                  <div className="flex h-44 items-center justify-center bg-gray-50">
                    <Image
                      src={product.thumbnail}
                      alt={product.title}
                      width={300}
                      height={176}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <h2 className="mt-4 font-semibold">{product.title}</h2>

                  <p className="mt-2 font-bold text-indigo-700">
                    {formatPrice(product.price)}
                  </p>

                  <p className="mt-2 text-sm text-yellow-600">
                    ⭐ {product.rating}
                  </p>
                </Link>

                <button
                  onClick={() => addToCart(product, 1)}
                  disabled={isOutOfStock || isAtStockLimit}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                >
                  <ShoppingCart className="h-4 w-4" />
                  {isOutOfStock
                    ? "Out of Stock"
                    : isAtStockLimit
                      ? "Stock Limit Reached"
                      : "Add to Cart"}
                </button>

                <button
                  onClick={() => addToCompare(product)}
                  disabled={isCompared || compareItems.length >= 4}
                  className="mt-3 w-full rounded-lg border border-indigo-600 px-4 py-2 text-indigo-600 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isCompared ? "Added to Compare" : "Add to Compare"}
                </button>
              </div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <p className="py-10 text-center text-gray-500">
            No products found.
          </p>
        )}
      </div>
    </main>
  );
}
