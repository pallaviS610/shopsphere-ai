
"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getProducts,
  getProductById,
  searchProducts,
  getCategories,
  getProductsByCategory,
} from "../services/productService";

export function useProducts(limit = 20, skip = 0) {
  return useQuery({
    queryKey: ["products", limit, skip],
    queryFn: () => getProducts(limit, skip),
  });
}

export function useProduct(id) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id),
    enabled: Boolean(id),
  });
}

export function useProductSearch(query) {
  return useQuery({
    queryKey: ["product-search", query],
    queryFn: () => searchProducts(query),
    enabled: Boolean(query?.trim()),
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
}

export function useCategoryProducts(category) {
  return useQuery({
    queryKey: ["category-products", category],
    queryFn: () => getProductsByCategory(category),
    enabled: Boolean(category),
  });
}
