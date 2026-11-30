
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useProfileStore } from "@/store/profileStore";

export default function AccountPage() {
  const profile = useProfileStore((state) => state.profile);
  const updateProfile = useProfileStore((state) => state.updateProfile);

  const [form, setForm] = useState(() => ({ ...profile }));
  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim()) {
      setMessage("Name and email are required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    updateProfile({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      avatar: form.avatar.trim(),
    });

    setMessage("Profile updated successfully!");
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-gray-900">My Account</h1>

        <p className="mt-2 text-gray-500">
          View and manage your personal information.
        </p>

        <section className="mt-8 rounded-xl bg-white p-6 shadow sm:p-8">
          <h2 className="mb-6 text-xl font-semibold text-gray-900">
            Profile Information
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-2 block font-medium text-gray-700">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block font-medium text-gray-700">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block font-medium text-gray-700">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none"
                placeholder="Enter your phone number"
              />
            </div>

            <div>
              <label htmlFor="avatar" className="mb-2 block font-medium text-gray-700">
                Avatar Image URL
              </label>
              <input
                id="avatar"
                name="avatar"
                type="url"
                value={form.avatar}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none"
                placeholder="Paste an image URL (optional)"
              />
            </div>

            {form.avatar && (
              <div>
                <p className="mb-2 text-sm font-medium text-gray-700">
                  Avatar Preview
                </p>
                <Image
                  src={form.avatar}
                  alt="Profile avatar preview"
                  width={80}
                  height={80}
                  unoptimized
                  className="h-20 w-20 rounded-full border object-cover"
                />
              </div>
            )}

            {message && (
              <p
                role="status"
                className={`text-sm ${
                  message.includes("successfully")
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 sm:w-auto"
            >
              Save Profile
            </button>
          </form>
        </section>

        <section className="mt-6 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-semibold text-gray-900">
            Address Management
          </h2>
          <p className="mt-2 text-gray-500">
            Add and manage your shipping addresses.
          </p>
          <Link
            href="/account/addresses"
            className="mt-4 inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Manage Addresses
          </Link>
        </section>

        <section className="mt-6 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-semibold text-gray-900">
            My Reviews
          </h2>
          <p className="mt-2 text-gray-500">
            View, edit, and manage your submitted product reviews.
          </p>
          <Link
            href="/account/reviews"
            className="mt-4 inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Manage Reviews
          </Link>
        </section>

        <section className="mt-6 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-semibold text-gray-900">
            Recommendation Preferences
          </h2>
          <p className="mt-2 text-gray-500">
            Understand which shopping activities influence your product recommendations and manage your preferences.
          </p>
          <Link
            href="/account/recommendation-preferences"
            className="mt-4 inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Manage Recommendation Preferences
          </Link>
        </section>
      </div>
    </main>
  );
}
