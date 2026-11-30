
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCompareStore = create(
  persist(
    (set) => ({
      items: [],

      addToCompare: (product) =>
        set((state) => {
          if (state.items.some((item) => item.id === product.id)) {
            return state;
          }

          if (state.items.length >= 4) {
            return state;
          }

          return {
            items: [...state.items, product],
          };
        }),

      removeFromCompare: (productId) =>
        set((state) => ({
          items: state.items.filter(
            (item) => item.id !== productId
          ),
        })),

      clearCompare: () => set({ items: [] }),
    }),
    {
      name: "shopsphere-compare",
    }
  )
);
