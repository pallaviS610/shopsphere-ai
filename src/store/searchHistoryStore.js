
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useSearchHistoryStore = create(
  persist(
    (set) => ({
      searchHistory: [],

      addSearch: (term) =>
        set((state) => {
          const cleanedTerm = term.trim();

          if (!cleanedTerm) {
            return state;
          }

          const updatedHistory = state.searchHistory.filter(
            (item) => item.toLowerCase() !== cleanedTerm.toLowerCase()
          );

          return {
            searchHistory: [cleanedTerm, ...updatedHistory].slice(0, 10),
          };
        }),

      clearSearchHistory: () => set({ searchHistory: [] }),
    }),
    {
      name: "shopsphere-search-history",
    }
  )
);
