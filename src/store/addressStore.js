
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAddressStore = create(
  persist(
    (set) => ({
      addresses: [],

      addAddress: (address) =>
        set((state) => {
          const isFirstAddress = state.addresses.length === 0;

          return {
            addresses: [
              ...state.addresses,
              {
                ...address,
                id: Date.now().toString(),
                isDefault: isFirstAddress,
              },
            ],
          };
        }),

      updateAddress: (id, updatedAddress) =>
        set((state) => ({
          addresses: state.addresses.map((address) =>
            address.id === id
              ? { ...address, ...updatedAddress, id }
              : address
          ),
        })),

      deleteAddress: (id) =>
        set((state) => {
          const remainingAddresses = state.addresses.filter(
            (address) => address.id !== id
          );

          if (
            state.addresses.find((address) => address.id === id)?.isDefault &&
            remainingAddresses.length > 0
          ) {
            remainingAddresses[0].isDefault = true;
          }

          return { addresses: remainingAddresses };
        }),

      setDefaultAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.map((address) => ({
            ...address,
            isDefault: address.id === id,
          })),
        })),
    }),
    { name: "shopsphere-addresses" }
  )
);
