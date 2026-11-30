
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRecentlyViewedStore } from "@/store/recentlyViewedStore";
import { formatPrice } from "@/utils/formatPrice";

export default function RecentlyViewed() {
  const items = useRecentlyViewedStore((state) => state.items);
  const clearRecentlyViewed = useRecentlyViewedStore(
    (state) => state.clearRecentlyViewed
  );

  const [showConfirmation, setShowConfirmation] = useState(false);

  function handleClearHistory() {
    clearRecentlyViewed();
    setShowConfirmation(false);
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-xl bg-white p-10 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900">
            No recently viewed products
          </h2>
          <p className="mt-2 text-gray-500">
            Products you explore will appear here.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Explore Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Recently Viewed
          </h2>
          <p className="mt-2 text-gray-500">
            {items.length} product{items.length === 1 ? "" : "s"} in your
            browsing history.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowConfirmation(true)}
          className="rounded-lg border border-red-300 px-4 py-2 font-semibold text-red-600 hover:bg-red-50"
        >
          Clear History
        </button>
      </div>

      {showConfirmation && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="clear-history-title"
          className="mb-6 rounded-xl border border-red-200 bg-red-50 p-5"
        >
          <h3
            id="clear-history-title"
            className="font-semibold text-gray-900"
          >
            Clear your browsing history?
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            This will remove all products from your recently viewed history.
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleClearHistory}
              className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
            >
              Yes, Clear History
            </button>
            <button
              type="button"
              onClick={() => setShowConfirmation(false)}
              className="rounded-lg border border-gray-300 px-4 py-2 font-semibold text-gray-700 hover:bg-white"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-48 items-center justify-center bg-gray-100 p-5">
              <Image
                src={product.thumbnail}
                alt={product.title}
                width={300}
                height={192}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="p-4">
              <p className="text-sm capitalize text-gray-500">
                {product.category}
              </p>

              <h3 className="mt-2 font-semibold">
                {product.title}
              </h3>

              <p className="mt-3 font-bold text-indigo-700">
                {formatPrice(product.price)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
