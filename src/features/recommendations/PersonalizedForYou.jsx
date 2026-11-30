
"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";

import { useProducts } from "@/hooks/useProducts";
import { useRecommendations } from "@/hooks/useRecommendations";

import { useRecentlyViewedStore } from "@/store/recentlyViewedStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import { useOrderStore } from "@/store/orderStore";
import { useSearchHistoryStore } from "@/store/searchHistoryStore";

import { formatPrice } from "@/utils/formatPrice";

export default function PersonalizedForYou() {
  const { data, isLoading, isError } = useProducts(100);

  const recentlyViewed = useRecentlyViewedStore((state) => state.items);
  const wishlistItems = useWishlistStore((state) => state.items);
  const cartItems = useCartStore((state) => state.items);
  const orders = useOrderStore((state) => state.orders);
  const searchHistory = useSearchHistoryStore(
    (state) => state.searchHistory
  );

  const signals = useMemo(() => {
    const interactedProducts = [
      ...recentlyViewed,
      ...wishlistItems,
      ...cartItems,
    ];

    const preferredProduct = interactedProducts[0];

    const prices = interactedProducts
      .map((product) => product.price)
      .filter(Number.isFinite);

    const preferredPrice =
      prices.length > 0
        ? prices.reduce((total, price) => total + price, 0) /
          prices.length
        : undefined;

    const preferredTags = [
      ...new Set(
        interactedProducts.flatMap((product) => product.tags || [])
      ),
    ];

    // Derive brand preference from browsing and shopping activity.
    const brandCounts = new Map();

    interactedProducts.forEach((product) => {
      if (!product.brand) return;

      const brand = product.brand;
      brandCounts.set(brand, (brandCounts.get(brand) || 0) + 1);
    });

    const preferredBrand = [...brandCounts.entries()]
      .sort((a, b) => b[1] - a[1])[0]?.[0];

    // Collect product IDs from the user's saved local orders.
    const previousPurchaseIds = [
      ...new Set(
        orders.flatMap((order) =>
          (order.items || []).map((item) => item.id)
        )
      ),
    ];

    return {
      preferredCategory: preferredProduct?.category,
      preferredPrice,
      preferredTags,
      preferredBrand,
      recentlyViewedIds: recentlyViewed.map((product) => product.id),
      wishlistIds: wishlistItems.map((product) => product.id),
      cartIds: cartItems.map((product) => product.id),
      previousPurchaseIds,
      searchHistory,
    };
  }, [
    recentlyViewed,
    wishlistItems,
    cartItems,
    orders,
    searchHistory,
  ]);

  const {
    data: recommendations = [],
    isLoading: recommendationsLoading,
    isError: recommendationsError,
  } = useRecommendations({
    strategy: "personalized",
    products: data?.products || [],
    signals,
    limit: 4,
  });

  if (isLoading || recommendationsLoading) {
    return (
      <p className="p-6 text-center text-gray-500">
        Preparing your personalized recommendations...
      </p>
    );
  }

  if (isError || recommendationsError) {
    return (
      <p className="p-6 text-center text-red-500">
        Unable to load personalized recommendations.
      </p>
    );
  }

  if (recommendations.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <h2 className="mb-2 text-2xl font-bold text-gray-900">
        Personalized For You
      </h2>

      <p className="mb-6 text-gray-500">
        Suggestions based on your browsing, recent searches,
        wishlist, cart, previous orders, brand preferences
        and product interests.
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
                className="h-full w-full object-contain"
              />
            </div>

            <h3 className="mt-4 font-semibold">{product.title}</h3>

            <p className="mt-2 font-bold text-indigo-700">
              {formatPrice(product.price)}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {(product.recommendationReasons || [
                product.recommendationReason,
              ])
                .filter(Boolean)
                .map((reason, index) => (
                  <span
                    key={`${product.id}-${index}`}
                    className="rounded-full bg-indigo-50 px-2 py-1 text-xs text-indigo-700"
                  >
                    {reason}
                  </span>
                ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
