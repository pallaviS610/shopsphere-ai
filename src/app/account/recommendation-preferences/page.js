
"use client";

import { useState } from "react";
import Link from "next/link";

import { useRecentlyViewedStore } from "@/store/recentlyViewedStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import { useSearchHistoryStore } from "@/store/searchHistoryStore";
import { useOrderStore } from "@/store/orderStore";

import { PERSONALIZATION_WEIGHTS } from "@/features/recommendations/recommendationConfig";
import { formatPrice } from "@/utils/formatPrice";

const SIGNAL_LABELS = {
  category: "Preferred category",
  price: "Price similarity",
  tags: "Product interests and tags",
  rating: "Product ratings",
  recentlyViewed: "Recently viewed activity",
  wishlist: "Wishlist activity",
  cart: "Cart activity",
  previousPurchases: "Previous purchases",
  brand: "Preferred brand",
  searchHistory: "Search history",
};

export default function RecommendationPreferencesPage() {
  const recentlyViewed = useRecentlyViewedStore((state) => state.items);
  const clearRecentlyViewed = useRecentlyViewedStore(
    (state) => state.clearRecentlyViewed
  );

  const wishlist = useWishlistStore((state) => state.items);
  const cart = useCartStore((state) => state.items);
  const searchHistory = useSearchHistoryStore(
    (state) => state.searchHistory
  );
  const clearSearchHistory = useSearchHistoryStore(
    (state) => state.clearSearchHistory
  );
  const orders = useOrderStore((state) => state.orders);

  const [showConfirmation, setShowConfirmation] = useState(false);
  const [message, setMessage] = useState("");

  const purchasedProducts = orders.flatMap((order) => order.items || []);
  const uniquePurchasedProducts = [
    ...new Map(
      purchasedProducts.map((product) => [product.id, product])
    ).values(),
  ];

  const preferenceProducts = [
    ...recentlyViewed,
    ...wishlist,
    ...cart,
  ];

  const categories = [
    ...new Set(
      preferenceProducts
        .map((product) => product.category)
        .filter(Boolean)
    ),
  ];

  const prices = preferenceProducts
    .map((product) => product.price)
    .filter((price) => Number.isFinite(price));

  const minimumPrice = prices.length ? Math.min(...prices) : null;
  const maximumPrice = prices.length ? Math.max(...prices) : null;

  function handleReset() {
    clearRecentlyViewed();
    clearSearchHistory();

    setShowConfirmation(false);
    setMessage("Recommendation activity preferences have been reset.");
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/account"
          className="text-sm font-medium text-indigo-600 hover:underline"
        >
          ← Back to My Account
        </Link>

        <h1 className="mt-5 text-3xl font-bold text-gray-900">
          Recommendation Preferences
        </h1>

        <p className="mt-2 text-gray-600">
          Understand how your shopping activity influences the products
          recommended to you.
        </p>

        <section className="mt-8 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-semibold text-gray-900">
            Your Shopping Activity
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            These are the shopping signals currently stored in your account.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Recently viewed</p>
              <p className="mt-1 text-2xl font-bold">
                {recentlyViewed.length}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Products you have browsed
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Wishlist</p>
              <p className="mt-1 text-2xl font-bold">{wishlist.length}</p>
              <p className="mt-1 text-sm text-gray-500">
                Products you have saved
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Cart</p>
              <p className="mt-1 text-2xl font-bold">{cart.length}</p>
              <p className="mt-1 text-sm text-gray-500">
                Different products currently in your cart
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Recent searches</p>
              <p className="mt-1 text-2xl font-bold">
                {searchHistory.length}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Search terms saved
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Previous purchases</p>
              <p className="mt-1 text-2xl font-bold">
                {uniquePurchasedProducts.length}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Different products in your orders
              </p>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-semibold text-gray-900">
            Your Shopping Interests
          </h2>

          <div className="mt-5">
            <h3 className="font-medium text-gray-800">
              Categories found in your activity
            </h3>

            {categories.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <span
                    key={category}
                    className="rounded-full bg-indigo-50 px-3 py-2 text-sm text-indigo-700"
                  >
                    {category}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-gray-500">
                Browse or save products to build your category interests.
              </p>
            )}
          </div>

          <div className="mt-6">
            <h3 className="font-medium text-gray-800">
              Price range in your current activity
            </h3>

            {prices.length > 0 ? (
              <p className="mt-2 text-lg font-semibold text-gray-900">
                {formatPrice(minimumPrice)} – {formatPrice(maximumPrice)}
              </p>
            ) : (
              <p className="mt-2 text-sm text-gray-500">
                Price preferences will appear when product activity is available.
              </p>
            )}

            <p className="mt-1 text-xs text-gray-500">
              This is the observed price span of your recently viewed,
              wishlisted and cart products, not a fixed budget setting.
            </p>
          </div>

          {searchHistory.length > 0 && (
            <div className="mt-6">
              <h3 className="font-medium text-gray-800">
                Your recent searches
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {searchHistory.map((term, index) => (
                  <span
                    key={`${term}-${index}`}
                    className="rounded-full bg-gray-100 px-3 py-2 text-sm text-gray-700"
                  >
                    {term}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="mt-6 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-semibold text-gray-900">
            Recommendation Scoring
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Personalized recommendations use these configured weights.
            A higher percentage means that signal has a greater potential
            contribution to the recommendation score.
          </p>

          <div className="mt-6 space-y-5">
            {Object.entries(PERSONALIZATION_WEIGHTS).map(
              ([key, weight]) => (
                <div key={key}>
                  <div className="mb-2 flex justify-between gap-3 text-sm">
                    <span className="font-medium text-gray-700">
                      {SIGNAL_LABELS[key] || key}
                    </span>
                    <span className="font-semibold text-gray-900">
                      {(weight * 100).toFixed(0)}%
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-indigo-600"
                      style={{ width: `${weight * 100}%` }}
                    />
                  </div>
                </div>
              )
            )}
          </div>

          <p className="mt-5 border-t pt-4 text-sm font-semibold text-gray-700">
            Total scoring weight:{" "}
            {(
              Object.values(PERSONALIZATION_WEIGHTS).reduce(
                (total, weight) => total + weight,
                0
              ) * 100
            ).toFixed(0)}
            %
          </p>

          <p className="mt-4 rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">
            Technical note: wishlist and cart products are excluded from the
            Personalized For You candidate list. Their direct ID-match
            weights therefore do not currently contribute to those candidates.
            Separate wishlist-based and cart-based recommendation sections
            use their categories to suggest other products.
          </p>
        </section>

        <section className="mt-6 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-semibold text-gray-900">
            Reset Recommendation Activity
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            You can clear your recently viewed products and search history.
            Your wishlist, cart, orders, reviews and profile will remain
            unchanged.
          </p>

          {message && (
            <p role="status" className="mt-4 text-sm text-green-700">
              {message}
            </p>
          )}

          {!showConfirmation ? (
            <button
              type="button"
              onClick={() => {
                setMessage("");
                setShowConfirmation(true);
              }}
              className="mt-5 rounded-lg border border-red-300 px-5 py-3 font-semibold text-red-600 hover:bg-red-50"
            >
              Reset Recommendation Activity
            </button>
          ) : (
            <div className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4">
              <p className="font-semibold text-gray-900">
                Are you sure you want to reset this activity?
              </p>

              <p className="mt-2 text-sm text-gray-600">
                Your browsing history and recent searches will be cleared.
                Your other account and shopping data will be preserved.
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
                >
                  Yes, Reset Activity
                </button>

                <button
                  type="button"
                  onClick={() => setShowConfirmation(false)}
                  className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-white"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
