
// Simulated order baskets for Frequently Bought Together.
// Product IDs refer to products from the DummyJSON dataset.

export const mockOrderBaskets = [
  { orderId: "ORD-001", productIds: [1, 2, 3] },
  { orderId: "ORD-002", productIds: [1, 2, 5] },
  { orderId: "ORD-003", productIds: [2, 3, 4] },
  { orderId: "ORD-004", productIds: [1, 3, 5] },
  { orderId: "ORD-005", productIds: [4, 5, 6] },
  { orderId: "ORD-006", productIds: [1, 2, 4] },
  { orderId: "ORD-007", productIds: [3, 4, 5] },
  { orderId: "ORD-008", productIds: [1, 2, 3] },
];

// Simulated popularity and rating activity for Trending Products.
// These are demonstration values, not live sales statistics.

export const mockProductPopularity = [
  { productId: 1, recentViews: 950, previousViews: 700, recentOrders: 85, ratingVelocity: 12 },
  { productId: 2, recentViews: 1200, previousViews: 800, recentOrders: 110, ratingVelocity: 18 },
  { productId: 3, recentViews: 780, previousViews: 650, recentOrders: 72, ratingVelocity: 9 },
  { productId: 4, recentViews: 1100, previousViews: 900, recentOrders: 95, ratingVelocity: 15 },
  { productId: 5, recentViews: 650, previousViews: 500, recentOrders: 60, ratingVelocity: 7 },
  { productId: 6, recentViews: 500, previousViews: 450, recentOrders: 42, ratingVelocity: 5 },
  { productId: 7, recentViews: 1400, previousViews: 900, recentOrders: 125, ratingVelocity: 20 },
  { productId: 8, recentViews: 720, previousViews: 600, recentOrders: 55, ratingVelocity: 8 },
];
