
import { describe, it, expect } from "vitest";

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
} from "./mockRecommendationEngine";

const products = [
  {
    id: 1,
    title: "Product One",
    category: "beauty",
    brand: "Brand A",
    price: 100,
    rating: 4.5,
    stock: 10,
    tags: ["skincare", "cream"],
  },
  {
    id: 2,
    title: "Product Two",
    category: "beauty",
    brand: "Brand B",
    price: 120,
    rating: 4.2,
    stock: 5,
    tags: ["skincare"],
  },
  {
    id: 3,
    title: "Product Three",
    category: "furniture",
    brand: "Brand A",
    price: 500,
    rating: 4.8,
    stock: 0,
    tags: ["home"],
  },
];

describe("Recommendation Engine", () => {
  it("returns recently viewed products in the supplied order", () => {
    const result = getRecentlyViewed(products, [2, 1]);
    expect(result.map((product) => product.id)).toEqual([2, 1]);
  });

  it("returns similar products without the current product", () => {
    const result = getSimilarProducts(products, products[0]);
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].id).toBe(2);
    expect(result.some((product) => product.id === 1)).toBe(false);
  });

  it("returns only in-stock products from the selected category", () => {
    const result = getCategoryRecommendations(products, "beauty");
    expect(result.length).toBeGreaterThan(0);
    expect(
      result.every(
        (product) => product.category === "beauty" && product.stock > 0
      )
    ).toBe(true);
  });

  it("ranks products by preferred price similarity", () => {
    const result = getPriceRecommendations(products, 100);
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].id).toBe(1);
  });

  it("recommends other products matching wishlist categories", () => {
    const result = getWishlistRecommendations(products, [1]);
    expect(result.length).toBeGreaterThan(0);
    expect(result.some((product) => product.id === 2)).toBe(true);
    expect(result.some((product) => product.id === 1)).toBe(false);
  });

  it("recommends other products matching cart categories", () => {
    const result = getCartRecommendations(products, [1]);
    expect(result.length).toBeGreaterThan(0);
    expect(result.some((product) => product.id === 2)).toBe(true);
    expect(result.some((product) => product.id === 1)).toBe(false);
  });

  it("returns products found in simulated shared order baskets", () => {
    const result = getFrequentlyBoughtTogether(products, 1);
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((product) => product.id !== 1)).toBe(true);
    expect(result.every((product) => product.stock > 0)).toBe(true);
  });

  it("returns in-stock products with simulated popularity data", () => {
    const result = getTrendingProducts(products);
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((product) => product.stock > 0)).toBe(true);
    expect(result[0].recommendationScore).toBeDefined();
  });

  it("returns personalized products with scores and explanations", () => {
    const result = getPersonalizedForYou(products, {
      preferredCategory: "beauty",
      preferredPrice: 100,
      preferredTags: ["skincare"],
    });

    expect(result.length).toBeGreaterThan(0);
    expect(result[0].recommendationScore).toBeDefined();
    expect(result[0].recommendationReasons.length).toBeGreaterThan(0);

    for (let index = 1; index < result.length; index++) {
      expect(result[index - 1].recommendationScore).toBeGreaterThanOrEqual(
        result[index].recommendationScore
      );
    }
  });

  it("rewards products matching the preferred brand", () => {
    const result = getPersonalizedForYou(products, {
      preferredBrand: "Brand A",
    });

    const brandA = result.find((product) => product.id === 1);
    const brandB = result.find((product) => product.id === 2);

    expect(brandA.recommendationScore).toBeGreaterThan(
      brandB.recommendationScore
    );
    expect(brandA.recommendationReasons).toContain(
      "Matches your preferred brand: Brand A"
    );
  });

  it("rewards products from previous purchases", () => {
    const result = getPersonalizedForYou(products, {
      previousPurchaseIds: [1],
    });

    const purchasedProduct = result.find((product) => product.id === 1);
    const otherProduct = result.find((product) => product.id === 2);

    expect(purchasedProduct.recommendationScore).toBeGreaterThan(
      otherProduct.recommendationScore
    );
    expect(purchasedProduct.recommendationReasons).toContain(
      "Based on your previous purchases"
    );
  });

  it("excludes products already in the wishlist or cart", () => {
    const result = getPersonalizedForYou(products, {
      wishlistIds: [1],
      cartIds: [2],
    });

    expect(result.some((product) => product.id === 1)).toBe(false);
    expect(result.some((product) => product.id === 2)).toBe(false);
  });

  // New search-history tests

  it("rewards products matching recent search terms", () => {
    const searchProducts = [
      { ...products[0], title: "Mascara" },
      { ...products[1], title: "Face Cream" },
    ];

    const result = getPersonalizedForYou(searchProducts, {
      searchHistory: ["mascara"],
    });

    const mascara = result.find((product) => product.id === 1);
    const faceCream = result.find((product) => product.id === 2);

    expect(mascara.recommendationScore).toBeGreaterThan(
      faceCream.recommendationScore
    );

    expect(mascara.recommendationReasons).toContain(
      "Matches your recent search: mascara"
    );
  });

  it("does not add a search reason when no search term matches", () => {
    const result = getPersonalizedForYou(products, {
      searchHistory: ["laptop"],
    });

    result.forEach((product) => {
      expect(
        product.recommendationReasons.some((reason) =>
          reason.startsWith("Matches your recent search:")
        )
      ).toBe(false);
    });
  });
});
