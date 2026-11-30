
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/utils/formatPrice";
import CartRecommendations from "@/features/recommendations/CartRecommendations";

export default function CartPage() {
  const cart = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <>
      <main className="min-h-screen bg-gray-50 px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-800">
              Shopping Cart
            </h1>

            <Link href="/" className="text-indigo-600 hover:underline">
              Continue Shopping
            </Link>
          </div>

          {cart.length === 0 ? (
            <div className="rounded-xl bg-white p-10 text-center shadow">
              <h2 className="mb-3 text-2xl font-semibold">
                Your cart is empty
              </h2>

              <p className="mb-6 text-gray-500">
                You haven&apos;t added any products yet.
              </p>

              <Link
                href="/products"
                className="rounded-lg bg-indigo-600 px-6 py-3 text-white"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="space-y-4 lg:col-span-2">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-5 rounded-xl bg-white p-5 shadow sm:flex-row"
                  >
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      width={128}
                      height={128}
                      className="h-32 w-full object-contain sm:w-32"
                    />

                    <div className="flex-1">
                      <h2 className="text-lg font-semibold text-gray-800">
                        {item.title}
                      </h2>

                      <p className="mt-2 font-bold text-green-600">
                        {formatPrice(item.price)}
                      </p>

                      <div className="mt-4 flex items-center gap-3">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          className="rounded border px-3 py-1 disabled:opacity-40"
                          aria-label={`Decrease quantity of ${item.title}`}
                        >
                          -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          disabled={item.quantity >= item.stock}
                          className="rounded border px-3 py-1 disabled:opacity-40"
                          aria-label={`Increase quantity of ${item.title}`}
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="mt-4 text-sm text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>

                    <p className="font-bold text-gray-800">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}

                <button
                  onClick={clearCart}
                  className="text-red-600 hover:underline"
                >
                  Clear Cart
                </button>
              </div>

              <div className="h-fit rounded-xl bg-white p-6 shadow">
                <h2 className="mb-5 text-xl font-bold">Order Summary</h2>

                <div className="mb-3 flex justify-between">
                  <span>Total Items</span>
                  <span>{totalItems}</span>
                </div>

                <div className="flex justify-between border-t pt-4 text-lg font-bold">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                <p className="mt-3 text-sm text-gray-500">
                  Shipping and taxes will be calculated at checkout.
                </p>

                <Link
                  href="/checkout"
                  className="mt-6 block rounded-lg bg-indigo-600 py-3 text-center text-white hover:bg-indigo-700"
                >
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      <CartRecommendations />
    </>
  );
}
