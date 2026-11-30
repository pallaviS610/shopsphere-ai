
import { parseShoppingIntent } from "@/features/ai-assistant/intentParser";
import { searchProducts } from "@/services/productService";
import {
  getAssistantRecommendations,
  getSimilarProductRecommendations,
} from "@/services/recommendationService";
import { inrToUsd } from "@/lib/currency";

export async function getAssistantResponse(
  message,
  previousIntent = null,
  previousProducts = []
) {
  const intent = parseShoppingIntent(message);

  if (!intent) {
    return {
      message: `I'm not sure what you're looking for yet. Try one of these:

1. Show me smartphones under 30000
2. Find highly rated headphones
3. Show me laptops`,
      products: [],
      intent: null,
    };
  }

  try {
    const isTopicChange = intent.refinement === "topic-change";

    const category =
      intent.category ||
      (intent.refinement ? previousIntent?.category : null);

    if (!category) {
      return {
        message:
          "Which product category are you interested in? For example, smartphones or headphones.",
        products: [],
        intent,
      };
    }

    const result = await searchProducts(category);
    const allProducts = result?.products || [];

    if (intent.refinement === "similar") {
      const referenceProduct =
        previousProducts[intent.referenceIndex];

      if (!referenceProduct) {
        return {
          message:
            "I couldn't identify that product from the previous results. Please search for products first.",
          products: [],
          intent: previousIntent,
        };
      }

      const products = getSimilarProductRecommendations({
        products: allProducts,
        currentProduct: referenceProduct,
        limit: 8,
      });

      return {
        message: `Here are products similar to ${referenceProduct.title}.`,
        products,
        intent: previousIntent,
      };
    }

    const requestedMaxPrice =
      intent.maxPrice !== null && intent.maxPrice !== undefined
        ? inrToUsd(intent.maxPrice)
        : null;

    let minPrice = isTopicChange
      ? null
      : previousIntent?.minPrice ?? null;

    let maxPrice = isTopicChange
      ? requestedMaxPrice
      : requestedMaxPrice ?? previousIntent?.maxPrice ?? null;

    let minRating = isTopicChange
      ? intent.minRating
      : intent.minRating ?? previousIntent?.minRating ?? null;

    if (intent.refinement === "cheaper") {
      const previousBudget =
        previousIntent?.maxPrice ??
        (previousProducts.length > 0
          ? Math.max(
              ...previousProducts.map((product) =>
                Number(product.price)
              )
            )
          : null);

      if (previousBudget !== null && previousBudget > 0) {
        maxPrice = Math.floor(previousBudget * 0.8);
        minPrice = null;
      }
    }

    if (intent.refinement === "more-expensive") {
      const previousHighestPrice =
        previousProducts.length > 0
          ? Math.max(
              ...previousProducts.map((product) =>
                Number(product.price)
              )
            )
          : null;

      if (previousHighestPrice !== null) {
        minPrice = previousHighestPrice + 1;
        maxPrice = null;
      }
    }

    if (intent.refinement === "better-rated") {
      minRating = previousIntent?.minRating
        ? Math.min(previousIntent.minRating + 0.5, 5)
        : 4;
    }

    const updatedIntent = {
      category,
      minPrice,
      maxPrice,
      minRating,
    };

    const products = getAssistantRecommendations({
      products: allProducts,
      intent: updatedIntent,
      limit: 20,
    });

    if (products.length === 0) {
      return {
        message:
          "I couldn't find products matching those preferences. Try changing your budget or category.",
        products: [],
        intent: updatedIntent,
      };
    }

    return {
      message: `I found ${products.length} product(s) matching your preferences.`,
      products,
      intent: updatedIntent,
    };
  } catch (error) {
    console.error("Assistant service error:", error);

    return {
      message: "Something went wrong while searching. Please try again.",
      products: [],
      intent,
    };
  }
}
