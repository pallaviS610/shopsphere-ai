
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useWishlistStore = create(
  persist(
    (set) => ({
      items: [],

      addToWishlist: (product) =>
        set((state) => ({
          items: state.items.some((item) => item.id === product.id)
            ? state.items
            : [...state.items, product],
        })),

      removeFromWishlist: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        })),

      toggleWishlist: (product) =>
        set((state) => ({
          items: state.items.some((item) => item.id === product.id)
            ? state.items.filter((item) => item.id !== product.id)
            : [...state.items, product],
        })),

      isWishlisted: (productId) =>
        useWishlistStore.getState().items.some(
          (item) => item.id === productId
        ),

      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: "shopsphere-wishlist",
    }
  )
);
