
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useReviewStore = create(
  persist(
    (set) => ({
      reviews: [],

      addReview: (review) =>
        set((state) => ({
          reviews: [
            {
              ...review,
              id: Date.now().toString(),
              date: new Date().toISOString(),
            },
            ...state.reviews,
          ],
        })),

      updateReview: (id, updatedReview) =>
        set((state) => ({
          reviews: state.reviews.map((review) =>
            review.id === id
              ? { ...review, ...updatedReview }
              : review
          ),
        })),

      deleteReview: (id) =>
        set((state) => ({
          reviews: state.reviews.filter(
            (review) => review.id !== id
          ),
        })),
    }),
    {
      name: "shopsphere-reviews",
    }
  )
);
