
"use client";

import { useQuery } from "@tanstack/react-query";

import {
  getRecentlyViewedRecommendations,
  getSimilarProductRecommendations,
  getCategoryRecommendations,
  getPriceRecommendations,
  getWishlistRecommendations,
  getCartRecommendations,
  getFrequentlyBoughtTogetherRecommendations,
  getTrendingRecommendations,
  getPersonalizedRecommendations,
} from "../services/recommendationService";

const recommendationStrategies = {
  recentlyViewed: getRecentlyViewedRecommendations,
  similar: getSimilarProductRecommendations,
  category: getCategoryRecommendations,
  price: getPriceRecommendations,
  wishlist: getWishlistRecommendations,
  cart: getCartRecommendations,
  frequentlyBoughtTogether: getFrequentlyBoughtTogetherRecommendations,
  trending: getTrendingRecommendations,
  personalized: getPersonalizedRecommendations,
};

export function useRecommendations({
  strategy,
  products = [],
  ...options
}) {
  const recommendationFunction = recommendationStrategies[strategy];

  const productIds = products.map((product) => product.id);

  return useQuery({
    queryKey: [
      "recommendations",
      strategy,
      productIds,
      options,
    ],

    queryFn: () =>
      recommendationFunction({
        products,
        ...options,
      }),

    enabled:
      typeof recommendationFunction === "function" &&
      Array.isArray(products) &&
      products.length > 0,

    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
  });
}
