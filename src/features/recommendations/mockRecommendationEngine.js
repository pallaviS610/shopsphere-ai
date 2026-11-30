
// Helper: check whether a product is in stock
function isInStock(product) {
  return Number(product.stock) > 0;
}

// Helper: find products by their IDs
function getProductsByIds(products, ids = []) {
  return products.filter((product) => ids.includes(product.id));
}

// 1. Recently Viewed Products
export function getRecentlyViewed(products, recentlyViewedIds = [], limit = 10) {
  return recentlyViewedIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean)
    .slice(0, limit);
}

// 2. Similar Products
export function getSimilarProducts(products, currentProduct, limit = 10) {
  if (!currentProduct) return [];

  return products
    .filter(
      (product) =>
        product.id !== currentProduct.id &&
        isInStock(product)
    )
    .map((product) => {
      let score = 0;

      if (product.category === currentProduct.category) score += 3;
      if (product.brand === currentProduct.brand) score += 2;

      const currentTags = currentProduct.tags || [];
      const productTags = product.tags || [];

      score += productTags.filter((tag) =>
        currentTags.includes(tag)
      ).length;

      return { ...product, recommendationScore: score };
    })
    .filter((product) => product.recommendationScore > 0)
    .sort((a, b) => b.recommendationScore - a.recommendationScore)
    .slice(0, limit);
}

// 3. Category Recommendations
export function getCategoryRecommendations(products, category, limit = 10) {
  return products
    .filter(
      (product) =>
        product.category === category && isInStock(product)
    )
    .slice(0, limit);
}

// 4. Price Recommendations
export function getPriceRecommendations(products, preferredPrice, limit = 10) {
  return products
    .filter(isInStock)
    .map((product) => ({
      ...product,
      priceDifference: Math.abs(
        Number(product.price) - Number(preferredPrice)
      ),
    }))
    .sort((a, b) => a.priceDifference - b.priceDifference)
    .slice(0, limit);
}

// 5. Wishlist Recommendations
export function getWishlistRecommendations(products, wishlistIds = [], limit = 10) {
  const wishlistProducts = getProductsByIds(products, wishlistIds);
  const wishlistCategories = [
    ...new Set(wishlistProducts.map((product) => product.category)),
  ];

  return products
    .filter(
      (product) =>
        !wishlistIds.includes(product.id) &&
        wishlistCategories.includes(product.category) &&
        isInStock(product)
    )
    .slice(0, limit);
}

// 6. Cart Recommendations
export function getCartRecommendations(products, cartIds = [], limit = 10) {
  const cartProducts = getProductsByIds(products, cartIds);
  const cartCategories = [
    ...new Set(cartProducts.map((product) => product.category)),
  ];

  return products
    .filter(
      (product) =>
        !cartIds.includes(product.id) &&
        cartCategories.includes(product.category) &&
        isInStock(product)
    )
    .slice(0, limit);
}

// 7. Frequently Bought Together
export function getFrequentlyBoughtTogether(products, productId, limit = 10) {
  const selectedProduct = products.find(
    (product) => product.id === productId
  );

  if (!selectedProduct) return [];

  const selectedTags = selectedProduct.tags || [];

  return products
    .filter(
      (product) =>
        product.id !== productId && isInStock(product)
    )
    .map((product) => {
      let score = 0;

      if (product.category === selectedProduct.category) score += 2;

      score += (product.tags || []).filter((tag) =>
        selectedTags.includes(tag)
      ).length;

      return { ...product, recommendationScore: score };
    })
    .filter((product) => product.recommendationScore > 0)
    .sort((a, b) => b.recommendationScore - a.recommendationScore)
    .slice(0, limit);
}

// 8. Trending Products
export function getTrendingProducts(products, limit = 10) {
  return products
    .filter(isInStock)
    .map((product) => ({
      ...product,
      recommendationScore:
        Number(product.popularity ?? product.rating ?? 0),
    }))
    .sort((a, b) => b.recommendationScore - a.recommendationScore)
    .slice(0, limit);
}

// 9. Personalized Recommendations
export function getPersonalizedForYou(products, preferences = {}, limit = 10) {
  const {
    preferredCategory,
    preferredPrice,
    preferredTags = [],
    preferredBrand,
    previousPurchaseIds = [],
    wishlistIds = [],
    cartIds = [],
    searchHistory = [],
  } = preferences;

  const excludedIds = [...wishlistIds, ...cartIds];

  return products
    .filter(
      (product) =>
        !excludedIds.includes(product.id) && isInStock(product)
    )
    .map((product) => {
      let score = 0;
      const reasons = [];

      if (preferredCategory && product.category === preferredCategory) {
        score += 5;
        reasons.push(`Matches your preferred category: ${preferredCategory}`);
      }

      if (preferredPrice !== undefined && preferredPrice !== null) {
        const difference = Math.abs(
          Number(product.price) - Number(preferredPrice)
        );

        if (difference <= Number(preferredPrice) * 0.2) {
          score += 3;
          reasons.push("Matches your preferred price range");
        }
      }

      const matchingTags = (product.tags || []).filter((tag) =>
        preferredTags.includes(tag)
      );

      if (matchingTags.length > 0) {
        score += matchingTags.length * 2;
        reasons.push("Matches your preferred interests");
      }

      if (preferredBrand && product.brand === preferredBrand) {
        score += 5;
        reasons.push(`Matches your preferred brand: ${preferredBrand}`);
      }

      if (previousPurchaseIds.includes(product.id)) {
        score += 4;
        reasons.push("Based on your previous purchases");
      }

      searchHistory.forEach((term) => {
        const searchTerm = String(term).toLowerCase();

        if (
          searchTerm &&
          String(product.title).toLowerCase().includes(searchTerm)
        ) {
          score += 5;
          reasons.push(`Matches your recent search: ${searchTerm}`);
        }
      });

      return {
        ...product,
        recommendationScore: score,
        recommendationReasons: reasons,
      };
    })
    .sort((a, b) => b.recommendationScore - a.recommendationScore)
    .slice(0, limit);
}

// 10. AI Assistant Structured Recommendations
export function getAssistantRecommendations(
  products,
  { category, minPrice, maxPrice, minRating } = {},
  limit = 20
) {
  return products
    .filter((product) => {
      const categoryMatches =
        !category || product.category === category;

      const minimumPriceMatches =
        minPrice === null ||
        minPrice === undefined ||
        Number(product.price) >= minPrice;

      const maximumPriceMatches =
        maxPrice === null ||
        maxPrice === undefined ||
        Number(product.price) <= maxPrice;

      const ratingMatches =
        minRating === null ||
        minRating === undefined ||
        Number(product.rating) >= minRating;

      return (
        categoryMatches &&
        minimumPriceMatches &&
        maximumPriceMatches &&
        ratingMatches
      );
    })
    .sort((a, b) => Number(b.rating) - Number(a.rating))
    .slice(0, limit)
    .map((product) => ({
      ...product,
      recommendationReason:
        "Matched your shopping assistant preferences",
    }));
}
