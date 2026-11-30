
"use client";

import { useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { useOrderStore } from "@/store/orderStore";
import { useAddressStore } from "@/store/addressStore";
import { formatPrice } from "@/utils/formatPrice";

const initialForm = {
  fullName: "",
  email: "",
  address: "",
  city: "",
  postalCode: "",
  phone: "",
  state: "",
  country: "",
};

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const addOrder = useOrderStore((state) => state.addOrder);

  const addresses = useAddressStore((state) => state.addresses);

  const defaultAddress =
    addresses.find((address) => address.isDefault) || addresses[0];

  const [form, setForm] = useState(() => ({
    ...initialForm,
    fullName: defaultAddress?.fullName || "",
    address: defaultAddress?.addressLine || "",
    city: defaultAddress?.city || "",
    postalCode: defaultAddress?.postalCode || "",
    phone: defaultAddress?.phone || "",
    state: defaultAddress?.state || "",
    country: defaultAddress?.country || "",
  }));

  const [errors, setErrors] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    Object.entries(form).forEach(([key, value]) => {
      if (!value.trim()) {
        newErrors[key] = "This field is required.";
      }
    });

    if (
      form.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (
      form.phone &&
      !/^[6-9]\d{9}$/.test(form.phone)
    ) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    if (
      form.postalCode &&
      !/^\d{6}$/.test(form.postalCode)
    ) {
      newErrors.postalCode = "Enter a valid 6-digit PIN code.";
    }

    setErrors(newErrors);

    if (items.length === 0 || Object.keys(newErrors).length > 0) {
      return;
    }

    const orderDate = new Date().toISOString();

    const order = {
      id: `ORD-${Date.now()}`,
      customer: { ...form },
      items: [...items],
      total: subtotal,
      status: "Order Placed",
      date: orderDate,
      trackingHistory: [
        {
          status: "Order Placed",
          timestamp: orderDate,
        },
      ],
    };

    addOrder(order);
    clearCart();
    setOrderPlaced(true);
  }

  if (orderPlaced) {
    return (
      <main className="min-h-screen bg-gray-50 px-6 py-16">
        <div className="mx-auto max-w-xl rounded-xl bg-white p-10 text-center shadow">
          <h1 className="text-3xl font-bold text-green-600">
            Order Placed Successfully!
          </h1>

          <p className="mt-4 text-gray-600">
            Your simulated order has been saved.
            No real payment was made.
          </p>

          <Link
            href="/orders"
            className="mt-8 inline-block rounded-lg bg-indigo-600 px-6 py-3 text-white"
          >
            View My Orders
          </Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50 px-6 py-16">
        <div className="mx-auto max-w-xl rounded-xl bg-white p-10 text-center shadow">
          <h1 className="text-2xl font-bold">Your cart is empty</h1>

          <p className="mt-3 text-gray-500">
            Add products to your cart before checkout.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-block rounded-lg bg-indigo-600 px-6 py-3 text-white"
          >
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  const fields = [
    { name: "fullName", label: "Full Name", type: "text" },
    { name: "email", label: "Email Address", type: "email" },
    { name: "phone", label: "Phone Number", type: "tel" },
    { name: "address", label: "Street Address", type: "text" },
    { name: "city", label: "City", type: "text" },
    { name: "state", label: "State", type: "text" },
    { name: "postalCode", label: "PIN Code", type: "text" },
    { name: "country", label: "Country", type: "text" },
  ];

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">
        <section className="rounded-xl bg-white p-6 shadow lg:col-span-2">
          <h1 className="mb-6 text-3xl font-bold">Checkout</h1>

          {defaultAddress ? (
            <p className="mb-5 rounded-lg bg-green-50 p-3 text-sm text-green-700">
              Your saved default address has been filled in automatically.
              You can edit it below.
            </p>
          ) : (
            <p className="mb-5 rounded-lg bg-yellow-50 p-3 text-sm text-yellow-800">
              You haven&apos;t saved an address yet. Enter your delivery details
              below or{" "}
              <Link
                href="/account/addresses"
                className="font-semibold underline"
              >
                add an address to your account
              </Link>.
            </p>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <h2 className="mb-4 text-xl font-semibold">
              Delivery Information
            </h2>

            <div className="space-y-4">
              {fields.map((field) => (
                <div key={field.name}>
                  <label
                    htmlFor={field.name}
                    className="mb-1 block font-medium"
                  >
                    {field.label}
                  </label>

                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    inputMode={
                      field.name === "phone" ||
                      field.name === "postalCode"
                        ? "numeric"
                        : undefined
                    }
                    maxLength={
                      field.name === "phone"
                        ? 10
                        : field.name === "postalCode"
                          ? 6
                          : undefined
                    }
                    value={form[field.name]}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors[field.name])}
                    aria-describedby={
                      errors[field.name]
                        ? `${field.name}-error`
                        : undefined
                    }
                    className={`w-full rounded-lg border px-4 py-3 focus:outline-none ${
                      errors[field.name]
                        ? "border-red-500 focus:border-red-500"
                        : "border-gray-300 focus:border-indigo-500"
                    }`}
                  />

                  {errors[field.name] && (
                    <p
                      id={`${field.name}-error`}
                      className="mt-1 text-sm text-red-600"
                    >
                      {errors[field.name]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <button
              type="submit"
              className="mt-8 w-full rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              Place Simulated Order
            </button>

            <p className="mt-3 text-center text-sm text-gray-500">
              Demo only — no real payment will be collected.
            </p>
          </form>
        </section>

        <aside className="h-fit rounded-xl bg-white p-6 shadow">
          <h2 className="mb-5 text-xl font-bold">Order Summary</h2>

          {items.map((item) => (
            <div
              key={item.id}
              className="mb-4 flex justify-between gap-3 text-sm"
            >
              <span>
                {item.title} × {item.quantity}
              </span>

              <span className="font-medium">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}

          <div className="flex justify-between border-t pt-4 font-bold">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <p className="mt-3 text-sm text-gray-500">
            Shipping and taxes are not included in this initial demo.
          </p>
        </aside>
      </div>
    </main>
  );
}
