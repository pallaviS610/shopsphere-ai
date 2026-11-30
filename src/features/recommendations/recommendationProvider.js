
import {
  getRecentlyViewed,
  getSimilarProducts,
  getCategoryRecommendations,
  getPriceRecommendations,
  getWishlistRecommendations,
  getCartRecommendations,
  getFrequentlyBoughtTogether,
  getTrendingProducts,
  getPersonalizedForYou,
  getAssistantRecommendations,
} from "./mockRecommendationEngine";

// Mock Recommendation Provider
// Provides a consistent interface for all recommendation strategies.

export const mockRecommendationProvider = {
  getRecentlyViewed({ products, recentlyViewedIds, limit }) {
    return getRecentlyViewed(products, recentlyViewedIds, limit);
  },

  getSimilarProducts({ products, currentProduct, limit }) {
    return getSimilarProducts(products, currentProduct, limit);
  },

  getCategoryRecommendations({ products, category, limit }) {
    return getCategoryRecommendations(products, category, limit);
  },

  getPriceRecommendations({ products, preferredPrice, limit }) {
    return getPriceRecommendations(products, preferredPrice, limit);
  },

  getWishlistRecommendations({ products, wishlistIds, limit }) {
    return getWishlistRecommendations(products, wishlistIds, limit);
  },

  getCartRecommendations({ products, cartIds, limit }) {
    return getCartRecommendations(products, cartIds, limit);
  },

  getFrequentlyBoughtTogether({ products, currentProductId, limit }) {
    return getFrequentlyBoughtTogether(
      products,
      currentProductId,
      limit
    );
  },

  getTrendingProducts({ products, limit }) {
    return getTrendingProducts(products, limit);
  },

  getPersonalizedForYou({ products, signals, limit }) {
    return getPersonalizedForYou(products, signals, limit);
  },

  getAssistantRecommendations({ products, intent, limit }) {
    return getAssistantRecommendations(products, intent, limit);
  },
};
