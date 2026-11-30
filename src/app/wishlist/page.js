
"use client";

import Image from "next/image";
import Link from "next/link";
import { useWishlistStore } from "@/store/wishlistStore";
import { formatPrice } from "@/utils/formatPrice";

export default function WishlistPage() {
  const items = useWishlistStore((state) => state.items);
  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist
  );
  const toggleWishlist = useWishlistStore(
    (state) => state.toggleWishlist
  );

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          My Wishlist
        </h1>

        {items.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow">
            <h2 className="mb-3 text-2xl font-semibold">
              Your wishlist is empty
            </h2>

            <p className="mb-6 text-gray-500">
              Save products you like and find them here.
            </p>

            <Link
              href="/products"
              className="rounded-lg bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
              >
                <Link href={`/products/${product.id}`}>
                  <div className="flex h-52 items-center justify-center bg-gray-100 p-5">
                    <Image
                      src={product.thumbnail}
                      alt={product.title}
                      width={300}
                      height={208}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </Link>

                <div className="p-4">
                  <h2 className="font-semibold">{product.title}</h2>

                  <p className="mt-3 text-lg font-bold text-indigo-700">
                    {formatPrice(product.price)}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                      href={`/products/${product.id}`}
                      className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
                    >
                      View Product
                    </Link>

                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="rounded-lg border border-red-500 px-4 py-2 text-red-600 hover:bg-red-50"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
