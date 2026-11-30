
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useProfileStore = create(
  persist(
    (set) => ({
      profile: {
        name: "",
        email: "",
        phone: "",
        avatar: "",
      },

      updateProfile: (updatedProfile) =>
        set((state) => ({
          profile: {
            ...state.profile,
            ...updatedProfile,
          },
        })),

      resetProfile: () =>
        set({
          profile: {
            name: "",
            email: "",
            phone: "",
            avatar: "",
          },
        }),
    }),
    {
      name: "shopsphere-profile",
    }
  )
);
