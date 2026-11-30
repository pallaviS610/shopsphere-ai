
const CATEGORY_KEYWORDS = {
  headphones: ["headphones", "earphones", "earbuds"],
  smartphones: ["smartphones", "smartphone", "phones", "mobiles"],
  laptops: ["laptops", "laptop", "notebooks"],
  tablets: ["tablets", "tablet", "ipads"],
  beauty: ["beauty", "makeup", "cosmetics"],
  "skin-care": ["skin care", "skincare"],
  fragrances: ["fragrances", "perfumes", "perfume"],
  furniture: ["furniture"],
  groceries: ["groceries", "grocery"],
};

export function parseShoppingIntent(message) {
  if (typeof message !== "string" || !message.trim()) {
    return null;
  }

  const text = message.toLowerCase();
  let category = null;
  let maxPrice = null;
  let minRating = null;
  let refinement = null;
  let referenceIndex = null;

  for (const [key, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (
      keywords.some((keyword) =>
        new RegExp(
          `\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
          "i"
        ).test(text)
      )
    ) {
      category = key;
      break;
    }
  }

  const priceMatch = text.match(
    /(?:under|below|less than|within|max(?:imum)?|upto|up to)\s*₹?\s*([\d,]+)\s*(?:rupees|rs|inr)?/i
  );

  if (priceMatch) {
    maxPrice = Number(priceMatch[1].replace(/,/g, ""));
  }

  if (
    /\b(good|high|better|best|top)\s*(?:ratings?|rated)\b|\b(?:ratings?|rated)\s*(?:above|over|at least)\s*4\b/i.test(
      text
    )
  ) {
    minRating = 4;
  }

  if (
    category &&
    /\b(?:never mind|nevermind|instead|switch to|rather)\b/i.test(text)
  ) {
    refinement = "topic-change";
  } else if (/\b(cheaper|less expensive|lower priced)\b/i.test(text)) {
    refinement = "cheaper";
  } else if (
    /\b(more expensive|higher priced|more costly|costlier)\b/i.test(text)
  ) {
    refinement = "more-expensive";
  } else if (
    /\b(better ratings?|higher ratings?|better rated|higher rated)\b/i.test(
      text
    )
  ) {
    refinement = "better-rated";
    minRating = 4;
  } else if (
    /\b(?:more|something)\s+(?:like|similar to)\s+(?:the\s+)?second(?:\s+one)?\b/i.test(
      text
    )
  ) {
    refinement = "similar";
    referenceIndex = 1;
  }

  if (!category && maxPrice === null && minRating === null && !refinement) {
    return null;
  }

  return {
    category,
    maxPrice,
    minRating,
    refinement,
    referenceIndex,
  };
}
