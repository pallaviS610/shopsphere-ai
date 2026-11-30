
"use client";

import Link from "next/link";
import Image from "next/image";

import { useProducts } from "@/hooks/useProducts";
import { useRecommendations } from "@/hooks/useRecommendations";
import { useWishlistStore } from "@/store/wishlistStore";
import { formatPrice } from "@/utils/formatPrice";

export default function WishlistRecommendations() {
  const wishlistItems = useWishlistStore((state) => state.items);

  const {
    data,
    isLoading: productsLoading,
    isError: productsError,
  } = useProducts(100);

  const wishlistIds = wishlistItems.map((item) => item.id);

  const {
    data: recommendations = [],
    isLoading: recommendationsLoading,
    isError: recommendationsError,
  } = useRecommendations({
    strategy: "wishlist",
    products: data?.products || [],
    wishlistIds,
    limit: 4,
  });

  if (wishlistItems.length === 0) return null;

  if (productsLoading || recommendationsLoading) {
    return (
      <p className="p-6 text-gray-500">
        Loading wishlist recommendations...
      </p>
    );
  }

  if (productsError || recommendationsError) {
    return (
      <p className="p-6 text-red-500">
        Unable to load wishlist recommendations.
      </p>
    );
  }

  if (recommendations.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <h2 className="mb-2 text-2xl font-bold text-gray-900">
        Recommended From Your Wishlist
      </h2>

      <p className="mb-6 text-gray-500">
        More products based on categories in your wishlist.
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {recommendations.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="rounded-xl border border-gray-200 bg-white p-4 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-40 items-center justify-center bg-gray-50">
              <Image
                src={product.thumbnail}
                alt={product.title}
                width={300}
                height={160}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>

            <h3 className="mt-4 font-semibold">
              {product.title}
            </h3>

            <p className="mt-2 font-bold text-indigo-700">
              {formatPrice(product.price)}
            </p>

            <p className="mt-2 text-xs text-gray-500">
              {product.recommendationReason}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
