
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { useProducts } from "@/hooks/useProducts";
import { useRecommendations } from "@/hooks/useRecommendations";
import { formatPrice } from "@/utils/formatPrice";

export default function PriceRecommendations() {
  const [preferredPrice, setPreferredPrice] = useState(500);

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
    strategy: "price",
    products: data?.products || [],
    preferredPrice,
    limit: 4,
  });

  const isLoading = productsLoading || recommendationsLoading;
  const isError = productsError || recommendationsError;

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <h2 className="text-2xl font-bold text-gray-900">
        Find Products Near Your Preferred Price
      </h2>

      <div className="mt-5 max-w-md">
        <label htmlFor="preferred-price" className="font-medium text-gray-700">
          Preferred price: {formatPrice(preferredPrice)}
        </label>

        <input
          id="preferred-price"
          type="range"
          min="50"
          max="3000"
          step="50"
          value={preferredPrice}
          onChange={(event) =>
            setPreferredPrice(Number(event.target.value))
          }
          className="mt-3 w-full accent-indigo-600"
        />
      </div>

      {isLoading && (
        <p className="mt-6 text-gray-500">
          Loading price recommendations...
        </p>
      )}

      {isError && (
        <p className="mt-6 text-red-500">
          Unable to load price recommendations.
        </p>
      )}

      {!isLoading && !isError && (
        <>
          <p className="mt-4 text-sm text-gray-600">
            Showing {recommendations.length} products closest to your preferred
            price.
          </p>

          {recommendations.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
          ) : (
            <p className="mt-6 text-gray-500">
              No price recommendations available.
            </p>
          )}
        </>
      )}
    </section>
  );
}
