
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCompareStore } from "@/store/compareStore";
import { formatPrice } from "@/utils/formatPrice";

export default function ComparePage() {
  const items = useCompareStore((state) => state.items);
  const removeFromCompare = useCompareStore(
    (state) => state.removeFromCompare
  );
  const clearCompare = useCompareStore(
    (state) => state.clearCompare
  );

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 px-6 py-16">
        <div className="mx-auto max-w-xl rounded-xl bg-white p-10 text-center shadow">
          <h1 className="text-3xl font-bold">Compare Products</h1>

          <p className="mt-4 text-gray-500">
            You haven&apos;t added any products to compare yet.
          </p>

          <Link
            href="/products"
            className="mt-8 inline-block rounded-lg bg-indigo-600 px-6 py-3 text-white"
          >
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  const comparisonRows = [
    {
      label: "Price",
      value: (product) => formatPrice(product.price),
    },
    {
      label: "Brand",
      value: (product) => product.brand || "Not available",
    },
    {
      label: "Category",
      value: (product) => product.category,
    },
    {
      label: "Rating",
      value: (product) => `${product.rating} / 5`,
    },
    {
      label: "Stock",
      value: (product) =>
        product.stock > 0
          ? `${product.stock} available`
          : "Out of stock",
    },
    {
      label: "Availability",
      value: (product) =>
        product.stock > 0 ? "In Stock" : "Out of Stock",
    },
    {
      label: "Description",
      value: (product) => product.description,
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Compare Products
            </h1>

            <p className="mt-2 text-gray-500">
              Compare product details side by side.
            </p>
          </div>

          <button
            onClick={clearCompare}
            className="rounded-lg border border-red-500 px-4 py-2 text-red-600 hover:bg-red-50"
          >
            Clear All
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl bg-white shadow">
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="w-40 p-4">Product Details</th>

                {items.map((product) => (
                  <th key={product.id} className="p-4">
                    <div className="flex flex-col gap-3">
                      <Image
                        src={product.thumbnail}
                        alt={product.title}
                        width={300}
                        height={128}
                        className="h-32 w-full object-contain"
                      />

                      <span className="font-semibold">
                        {product.title}
                      </span>

                      <Link
                        href={`/products/${product.id}`}
                        className="text-sm text-indigo-600 hover:underline"
                      >
                        View Product
                      </Link>

                      <button
                        onClick={() => removeFromCompare(product.id)}
                        className="text-sm text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.label} className="border-b last:border-0">
                  <th className="bg-gray-50 p-4 font-semibold">
                    {row.label}
                  </th>

                  {items.map((product) => (
                    <td key={product.id} className="p-4 text-sm">
                      {row.value(product)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-gray-500">
          Comparing {items.length} of 4 maximum products.
        </p>
      </div>
    </main>
  );
}
