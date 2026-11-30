
"use client";

import Image from "next/image";
import Link from "next/link";
import { useOrderStore, ORDER_STAGES } from "@/store/orderStore";
import { formatPrice } from "@/utils/formatPrice";

function getExpectedDelivery(order) {
  const date = new Date(order.date);
  date.setDate(date.getDate() + 5);
  return date.toLocaleDateString();
}

function OrderTimeline({ order }) {
  const history = order.trackingHistory?.length
    ? order.trackingHistory
    : [
        {
          status: "Order Placed",
          timestamp: order.date,
        },
      ];

  const currentStage = ORDER_STAGES.indexOf(order.status);

  return (
    <div className="mt-6">
      <h3 className="mb-5 text-lg font-semibold text-gray-900">
        Order Tracking
      </h3>

      <div className="space-y-4">
        {ORDER_STAGES.map((stage, index) => {
          const completedEntry = history.find(
            (entry) => entry.status === stage
          );

          const isCompleted = Boolean(completedEntry);
          const isCurrent = index === currentStage;

          return (
            <div key={stage} className="flex items-start gap-3">
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  isCompleted
                    ? "bg-green-600 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {isCompleted ? "✓" : index + 1}
              </div>

              <div className="flex-1">
                <p
                  className={`font-medium ${
                    isCompleted ? "text-gray-900" : "text-gray-400"
                  }`}
                >
                  {stage}

                  {isCurrent && (
                    <span className="ml-2 rounded-full bg-indigo-100 px-2 py-1 text-xs text-indigo-700">
                      Current Status
                    </span>
                  )}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  {completedEntry
                    ? new Date(completedEntry.timestamp).toLocaleString()
                    : "Awaiting completion"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function OrdersPage() {
  const orders = useOrderStore((state) => state.orders);
  const updateOrderStatus = useOrderStore(
    (state) => state.updateOrderStatus
  );

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          My Orders
        </h1>

        <p className="mb-8 text-gray-500">
          View your orders and track their delivery progress.
        </p>

        {orders.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow">
            <h2 className="mb-3 text-2xl font-semibold">
              No orders yet
            </h2>

            <p className="mb-6 text-gray-500">
              Your placed orders will appear here.
            </p>

            <Link
              href="/products"
              className="rounded-lg bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const currentIndex = ORDER_STAGES.indexOf(order.status);
              const nextStage = ORDER_STAGES[currentIndex + 1];

              return (
                <section
                  key={order.id}
                  className="rounded-xl bg-white p-5 shadow sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-4">
                    <div>
                      <h2 className="font-bold text-gray-900">
                        {order.id}
                      </h2>

                      <p className="mt-1 text-sm text-gray-500">
                        Ordered on {new Date(order.date).toLocaleString()}
                      </p>
                    </div>

                    <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                      {order.status}
                    </span>
                  </div>

                  <div className="grid gap-6 py-5 md:grid-cols-2">
                    <div>
                      <h3 className="mb-4 font-semibold text-gray-900">
                        Ordered Products
                      </h3>

                      <div className="space-y-4">
                        {order.items.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-4"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <Image
                                src={item.thumbnail}
                                alt={item.title}
                                width={64}
                                height={64}
                                className="h-16 w-16 shrink-0 object-contain"
                              />

                              <div className="min-w-0">
                                <p className="font-medium text-gray-900">
                                  {item.title}
                                </p>

                                <p className="text-sm text-gray-500">
                                  Quantity: {item.quantity}
                                </p>
                              </div>
                            </div>

                            <p className="shrink-0 font-semibold">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-lg bg-gray-50 p-4">
                      <h3 className="mb-3 font-semibold text-gray-900">
                        Delivery Details
                      </h3>

                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Name:</span>{" "}
                        {order.customer.fullName}
                      </p>

                      <p className="mt-2 text-sm text-gray-600">
                        <span className="font-medium">Address:</span>{" "}
                        {order.customer.address}
                      </p>

                      <p className="mt-2 text-sm text-gray-600">
                        <span className="font-medium">City:</span>{" "}
                        {order.customer.city}
                      </p>

                      <p className="mt-2 text-sm text-gray-600">
                        <span className="font-medium">Postal Code:</span>{" "}
                        {order.customer.postalCode}
                      </p>

                      <div className="mt-4 border-t pt-4">
                        <p className="text-sm text-gray-500">
                          Expected Delivery
                        </p>

                        <p className="mt-1 font-semibold text-gray-900">
                          {getExpectedDelivery(order)}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          Estimated date (5 days after order placement)
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <p className="flex justify-between font-bold text-gray-900">
                      <span>Order Total</span>
                      <span>{formatPrice(order.total)}</span>
                    </p>
                  </div>

                  <OrderTimeline order={order} />

                  {nextStage && (
                    <div className="mt-6 border-t pt-5">
                      <button
                        type="button"
                        onClick={() =>
                          updateOrderStatus(order.id, nextStage)
                        }
                        className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
                      >
                        Simulate Next Status: {nextStage}
                      </button>

                      <p className="mt-2 text-xs text-gray-500">
                        Demo control: advances this simulated order by one stage.
                      </p>
                    </div>
                  )}

                  {!nextStage && (
                    <p className="mt-6 border-t pt-5 font-semibold text-green-700">
                      This order has been delivered.
                    </p>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
