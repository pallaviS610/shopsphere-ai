
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useRecentlyViewedStore = create(
  persist(
    (set) => ({
      items: [],

      addRecentlyViewed: (product) =>
        set((state) => ({
          items: [
            product,
            ...state.items.filter((item) => item.id !== product.id),
          ].slice(0, 50),
        })),

      clearRecentlyViewed: () => set({ items: [] }),
    }),
    {
      name: "shopsphere-recently-viewed",
    }
  )
);
