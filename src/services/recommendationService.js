
import { mockRecommendationProvider } from "../features/recommendations/recommendationProvider";

const DEFAULT_LIMIT = 8;
const MAX_LIMIT = 20;

function getSafeProducts(products) {
  return Array.isArray(products) ? products : [];
}

function getSafeIds(ids) {
  return Array.isArray(ids) ? ids : [];
}

function getSafeSignals(signals) {
  return signals && typeof signals === "object" && !Array.isArray(signals)
    ? signals
    : {};
}

function getSafeIntent(intent) {
  if (!intent || typeof intent !== "object" || Array.isArray(intent)) {
    return {};
  }

  return {
    category:
      typeof intent.category === "string" ? intent.category : null,
    minPrice:
      Number.isFinite(intent.minPrice) ? intent.minPrice : null,
    maxPrice:
      Number.isFinite(intent.maxPrice) ? intent.maxPrice : null,
    minRating:
      Number.isFinite(intent.minRating) ? intent.minRating : null,
  };
}

function getLimit(limit) {
  return Number.isInteger(limit) && limit > 0
    ? Math.min(limit, MAX_LIMIT)
    : DEFAULT_LIMIT;
}

function runRecommendation(strategy, args) {
  const recommendationFunction = mockRecommendationProvider[strategy];

  if (typeof recommendationFunction !== "function") {
    console.error(`Unknown recommendation strategy: ${strategy}`);
    return [];
  }

  try {
    const result = recommendationFunction(args);
    return Array.isArray(result) ? result : [];
  } catch (error) {
    console.error(`Recommendation strategy failed: ${strategy}`, error);
    return [];
  }
}

export function getRecentlyViewedRecommendations({
  products,
  recentlyViewedIds = [],
  limit,
}) {
  return runRecommendation("getRecentlyViewed", {
    products: getSafeProducts(products),
    recentlyViewedIds: getSafeIds(recentlyViewedIds),
    limit: getLimit(limit),
  });
}

export function getSimilarProductRecommendations({
  products,
  currentProduct,
  limit,
}) {
  return runRecommendation("getSimilarProducts", {
    products: getSafeProducts(products),
    currentProduct,
    limit: getLimit(limit),
  });
}

export function getCategoryRecommendations({
  products,
  category,
  limit,
}) {
  return runRecommendation("getCategoryRecommendations", {
    products: getSafeProducts(products),
    category,
    limit: getLimit(limit),
  });
}

export function getPriceRecommendations({
  products,
  preferredPrice,
  limit,
}) {
  return runRecommendation("getPriceRecommendations", {
    products: getSafeProducts(products),
    preferredPrice,
    limit: getLimit(limit),
  });
}

export function getWishlistRecommendations({
  products,
  wishlistIds = [],
  limit,
}) {
  return runRecommendation("getWishlistRecommendations", {
    products: getSafeProducts(products),
    wishlistIds: getSafeIds(wishlistIds),
    limit: getLimit(limit),
  });
}

export function getCartRecommendations({
  products,
  cartIds = [],
  limit,
}) {
  return runRecommendation("getCartRecommendations", {
    products: getSafeProducts(products),
    cartIds: getSafeIds(cartIds),
    limit: getLimit(limit),
  });
}

export function getFrequentlyBoughtTogetherRecommendations({
  products,
  currentProductId,
  limit,
}) {
  return runRecommendation("getFrequentlyBoughtTogether", {
    products: getSafeProducts(products),
    currentProductId,
    limit: getLimit(limit),
  });
}

export function getTrendingRecommendations({ products, limit }) {
  return runRecommendation("getTrendingProducts", {
    products: getSafeProducts(products),
    limit: getLimit(limit),
  });
}

export function getPersonalizedRecommendations({
  products,
  signals = {},
  limit,
}) {
  return runRecommendation("getPersonalizedForYou", {
    products: getSafeProducts(products),
    signals: getSafeSignals(signals),
    limit: getLimit(limit),
  });
}

// AI Shopping Assistant
export function getAssistantRecommendations({
  products,
  intent,
  limit,
}) {
  return runRecommendation("getAssistantRecommendations", {
    products: getSafeProducts(products),
    intent: getSafeIntent(intent),
    limit: getLimit(limit),
  });
}
