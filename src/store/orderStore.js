
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const ORDER_STAGES = [
  "Order Placed",
  "Confirmed",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

export const useOrderStore = create(
  persist(
    (set) => ({
      orders: [],

      addOrder: (order) =>
        set((state) => ({
          orders: [
            {
              ...order,
              trackingHistory: order.trackingHistory?.length
                ? order.trackingHistory
                : [
                    {
                      status: "Order Placed",
                      timestamp: order.date || new Date().toISOString(),
                    },
                  ],
            },
            ...state.orders,
          ],
        })),

      updateOrderStatus: (orderId, newStatus) =>
        set((state) => ({
          orders: state.orders.map((order) => {
            if (order.id !== orderId) return order;

            const currentIndex = ORDER_STAGES.indexOf(order.status);
            const nextIndex = ORDER_STAGES.indexOf(newStatus);

            if (
              currentIndex < 0 ||
              nextIndex !== currentIndex + 1
            ) {
              return order;
            }

            return {
              ...order,
              status: newStatus,
              trackingHistory: [
                ...(order.trackingHistory || [
                  {
                    status: "Order Placed",
                    timestamp: order.date || new Date().toISOString(),
                  },
                ]),
                {
                  status: newStatus,
                  timestamp: new Date().toISOString(),
                },
              ],
            };
          }),
        })),

      clearOrders: () => set({ orders: [] }),
    }),
    {
      name: "shopsphere-orders",
    }
  )
);
