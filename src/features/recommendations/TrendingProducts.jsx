
"use client";

import Link from "next/link";
import Image from "next/image";
import { useProducts } from "@/hooks/useProducts";
import { useRecommendations } from "@/hooks/useRecommendations";
import { formatPrice } from "@/utils/formatPrice";

export default function TrendingProducts() {
  const {
    data,
    isLoading: productsLoading,
    isError: productsError,
  } = useProducts(100);

  const {
    data: trendingProducts = [],
    isLoading: recommendationsLoading,
    isError: recommendationsError,
  } = useRecommendations({
    strategy: "trending",
    products: data?.products || [],
    limit: 4,
  });

  if (productsLoading || recommendationsLoading) {
    return (
      <p className="p-6 text-center text-gray-500">
        Loading trending products...
      </p>
    );
  }

  if (productsError || recommendationsError) {
    return (
      <p className="p-6 text-center text-red-500">
        Unable to load trending products. Please try again later.
      </p>
    );
  }

  if (trendingProducts.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <h2 className="mb-2 text-2xl font-bold text-gray-900">
        Trending Products
      </h2>

      <p className="mb-6 text-gray-500">
        Popular products based on simulated views, orders and rating activity.
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {trendingProducts.map((product) => (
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
                className="h-full w-full object-contain"
              />
            </div>

            <h3 className="mt-4 font-semibold">{product.title}</h3>

            <p className="mt-2 font-bold text-indigo-700">
              {formatPrice(product.price)}
            </p>

            <p className="mt-2 text-sm text-yellow-600">
              ⭐ {product.rating} / 5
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
