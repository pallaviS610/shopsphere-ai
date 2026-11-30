
"use client";

import Image from "next/image";
import Link from "next/link";
import { useProducts, useCategories } from "@/hooks/useProducts";
import { useRecentlyViewedStore } from "@/store/recentlyViewedStore";
import { formatPrice } from "@/utils/formatPrice";

import RecentlyViewed from "@/features/recommendations/RecentlyViewed";
import CategoryRecommendations from "@/features/recommendations/CategoryRecommendations";
import PriceRecommendations from "@/features/recommendations/PriceRecommendations";
import WishlistRecommendations from "@/features/recommendations/WishlistRecommendations";
import TrendingProducts from "@/features/recommendations/TrendingProducts";
import PersonalizedForYou from "@/features/recommendations/PersonalizedForYou";

export default function Home() {
  const { data: productData, isLoading, isError, refetch } = useProducts(8);
  const { data: categories, isLoading: categoriesLoading } = useCategories();

  const recentlyViewed = useRecentlyViewedStore((state) => state.items);

  const selectedCategory =
    recentlyViewed.length > 0
      ? recentlyViewed[0].category
      : "beauty";

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="bg-indigo-700 px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-bold md:text-5xl">
          Welcome to ShopSphere AI
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-indigo-100">
          Discover products and enjoy a personalized shopping experience.
        </p>
        <Link
          href="/products"
          className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50"
        >
          Explore Products
        </Link>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">
          Shop by Category
        </h2>

        {categoriesLoading ? (
          <p className="text-gray-500">Loading categories...</p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {(categories || []).map((category) => (
              <Link
                key={category.slug}
                href={`/products?category=${category.slug}`}
                className="rounded-full border border-indigo-200 bg-white px-5 py-2 capitalize text-indigo-700 hover:bg-indigo-50"
              >
                {category.name}
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            Featured Products
          </h2>
          <Link href="/products" className="font-semibold text-indigo-600">
            View All →
          </Link>
        </div>

        {isLoading && (
          <p className="text-gray-500">Loading featured products...</p>
        )}

        {isError && (
          <div className="text-center">
            <p className="text-red-500">Unable to load featured products.</p>
            <button
              onClick={() => refetch()}
              className="mt-3 rounded bg-indigo-600 px-4 py-2 text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {!isLoading && !isError && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(productData?.products || []).map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="rounded-xl border border-gray-200 bg-white p-4 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-44 items-center justify-center bg-gray-50">
                  <Image
                    src={product.thumbnail}
                    alt={product.title}
                    width={300}
                    height={176}
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="mt-4 font-semibold">{product.title}</h3>
                <p className="mt-2 font-bold text-indigo-700">
                  {formatPrice(product.price)}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <TrendingProducts />

      <PersonalizedForYou />

      <CategoryRecommendations category={selectedCategory} />

      <PriceRecommendations />

      <WishlistRecommendations />

      <RecentlyViewed />
    </main>
  );
}
