
const BASE_URL = "https://dummyjson.com";

export async function getProducts(limit = 20, skip = 0) {
  const response = await fetch(
    `${BASE_URL}/products?limit=${limit}&skip=${skip}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

export async function getProductById(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
}

export async function searchProducts(query) {
  const cleanedQuery = query.trim();

  if (!cleanedQuery) {
    return { products: [], total: 0, skip: 0, limit: 0 };
  }

  // First, check whether the query is an exact category.
  const categoryResponse = await fetch(
    `${BASE_URL}/products/category/${encodeURIComponent(cleanedQuery)}`
  );

  if (categoryResponse.ok) {
    const categoryData = await categoryResponse.json();

    if (categoryData.products?.length > 0) {
      return categoryData;
    }
  }

  // Otherwise, search by product name or description.
  async function search(term) {
    const response = await fetch(
      `${BASE_URL}/products/search?q=${encodeURIComponent(term)}`
    );

    if (!response.ok) {
      throw new Error("Failed to search products");
    }

    return response.json();
  }

  let result = await search(cleanedQuery);

  // Try a singular version if the original search has no matches.
  if (!result.products?.length) {
    const singularQuery = cleanedQuery
      .split(/\s+/)
      .map((word) => {
        if (word.length > 4 && word.endsWith("ies")) {
          return `${word.slice(0, -3)}y`;
        }

        if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) {
          return word.slice(0, -1);
        }

        return word;
      })
      .join(" ");

    if (singularQuery.toLowerCase() !== cleanedQuery.toLowerCase()) {
      result = await search(singularQuery);
    }
  }

  const matchingProducts = result.products || [];

  if (matchingProducts.length === 0) {
    return result;
  }

  // Find categories of the matching products.
  const categories = [
    ...new Set(matchingProducts.map((product) => product.category)),
  ];

  // Fetch related products from those categories.
  const categoryResults = await Promise.all(
    categories.map(async (category) => {
      const response = await fetch(
        `${BASE_URL}/products/category/${encodeURIComponent(category)}`
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch ${category} products`);
      }

      return response.json();
    })
  );

  // Combine exact matches and related products without duplicates.
  const allProducts = [
    ...matchingProducts,
    ...categoryResults.flatMap((category) => category.products || []),
  ];

  const uniqueProducts = Array.from(
    new Map(allProducts.map((product) => [product.id, product])).values()
  );

  return {
    products: uniqueProducts,
    total: uniqueProducts.length,
    skip: 0,
    limit: uniqueProducts.length,
  };
}

export async function getCategories() {
  const response = await fetch(`${BASE_URL}/products/categories`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json();
}

export async function getProductsByCategory(category) {
  const response = await fetch(
    `${BASE_URL}/products/category/${encodeURIComponent(category)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch category products");
  }

  return response.json();
}
