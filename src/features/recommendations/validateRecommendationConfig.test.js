
import { describe, it, expect } from "vitest";

import {
  validateRecommendationWeights,
} from "./validateRecommendationConfig";

describe("Recommendation Weight Validation", () => {
  it("should accept the default recommendation weights", () => {
    const result = validateRecommendationWeights();

    expect(result.valid).toBe(true);
  });

  it("should reject weights that do not total 1", () => {
    const result = validateRecommendationWeights({
      category: 0.5,
      price: 0.5,
      rating: 0.5,
    });

    expect(result.valid).toBe(false);
  });

  it("should reject negative weights", () => {
    const result = validateRecommendationWeights({
      category: -0.2,
      price: 1.2,
    });

    expect(result.valid).toBe(false);
  });
});
