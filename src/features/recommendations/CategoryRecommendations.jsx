
"use client";

import Image from "next/image";
import Link from "next/link";

import { useProducts } from "@/hooks/useProducts";
import { useRecommendations } from "@/hooks/useRecommendations";
import { formatPrice } from "@/utils/formatPrice";

export default function CategoryRecommendations({ category }) {
  const {
    data,
    isLoading: productsLoading,
    isError: productsError,
  } = useProducts(100);

  const {
    data: recommendations = [],
    isLoading: recommendationsLoading,
    isError: recommendationsError,
  } = useRecommendations({
    strategy: "category",
    products: data?.products || [],
    category,
    limit: 4,
  });

  if (!category) return null;

  if (productsLoading || recommendationsLoading) {
    return (
      <p className="p-6 text-gray-500">
        Loading category recommendations...
      </p>
    );
  }

  if (productsError || recommendationsError) {
    return (
      <p className="p-6 text-red-500">
        Unable to load category recommendations.
      </p>
    );
  }

  if (recommendations.length === 0) {
    return (
      <p className="p-6 text-gray-500">
        No products found in this category.
      </p>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <h2 className="mb-6 text-2xl font-bold capitalize text-gray-900">
        Recommended in {category}
      </h2>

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
