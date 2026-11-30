
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useProductSearch } from "@/hooks/useProducts";
import { formatPrice } from "@/utils/formatPrice";
import { useSearchHistoryStore } from "@/store/searchHistoryStore";

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [query, setQuery] = useState("");

  const searchHistory = useSearchHistoryStore(
    (state) => state.searchHistory
  );

  const addSearch = useSearchHistoryStore(
    (state) => state.addSearch
  );

  const clearSearchHistory = useSearchHistoryStore(
    (state) => state.clearSearchHistory
  );

  const { data, isLoading, isError } = useProductSearch(query);

  const products = data?.products || [];

  function handleSearch(event) {
    event.preventDefault();

    const cleanedTerm = searchTerm.trim();

    if (!cleanedTerm) return;

    setQuery(cleanedTerm);
    addSearch(cleanedTerm);
  }

  function handleHistoryClick(term) {
    setSearchTerm(term);
    setQuery(term);
    addSearch(term);
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-2 text-3xl font-bold">
          Search Products
        </h1>

        <p className="mb-8 text-gray-500">
          Find products that match what you&apos;re looking for.
        </p>

        <form
          onSubmit={handleSearch}
          className="mb-6 flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search for products..."
            className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-indigo-500"
            aria-label="Search products"
          />

          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-8 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Search
          </button>
        </form>

        {searchHistory.length > 0 && (
          <section className="mb-10 rounded-xl border border-gray-200 bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                Recent Searches
              </h2>

              <button
                type="button"
                onClick={clearSearchHistory}
                className="text-sm font-medium text-red-600 hover:text-red-700"
              >
                Clear History
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              {searchHistory.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => handleHistoryClick(term)}
                  className="rounded-full border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:border-indigo-500 hover:bg-indigo-50"
                >
                  {term}
                </button>
              ))}
            </div>
          </section>
        )}

        {isLoading && (
          <p className="py-10 text-center">Searching products...</p>
        )}

        {isError && (
          <p className="py-10 text-center text-red-600">
            Unable to search products. Please try again.
          </p>
        )}

        {!isLoading && !isError && query && products.length === 0 && (
          <p className="py-10 text-center text-gray-500">
            No products found for &quot;{query}&quot;.
          </p>
        )}

        {!isLoading && !isError && query && products.length > 0 && (
          <>
            <h2 className="mb-5 text-xl font-semibold">
              Search Results ({products.length})
            </h2>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-52 items-center justify-center bg-gray-100 p-5">
                    <Image
                      src={product.thumbnail}
                      alt={product.title}
                      width={300}
                      height={208}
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

                    <p className="mt-3 text-lg font-bold text-indigo-700">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
