
import { PERSONALIZATION_WEIGHTS } from "./recommendationConfig";

export function validateRecommendationWeights(
  weights = PERSONALIZATION_WEIGHTS
) {
  if (!weights || typeof weights !== "object") {
    return {
      valid: false,
      message: "Recommendation weights must be an object.",
    };
  }

  const values = Object.values(weights);

  if (values.length === 0) {
    return {
      valid: false,
      message: "At least one recommendation weight is required.",
    };
  }

  const hasInvalidWeight = values.some(
    (weight) =>
      typeof weight !== "number" ||
      !Number.isFinite(weight) ||
      weight < 0 ||
      weight > 1
  );

  if (hasInvalidWeight) {
    return {
      valid: false,
      message: "Every weight must be a number between 0 and 1.",
    };
  }

  const total = values.reduce((sum, weight) => sum + weight, 0);

  if (Math.abs(total - 1) > 0.000001) {
    return {
      valid: false,
      message: `Recommendation weights must total 1. Current total: ${total}.`,
    };
  }

  return {
    valid: true,
    message: "Recommendation weights are valid.",
  };
}
