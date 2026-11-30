
"use client";

import { useState } from "react";
import { useAddressStore } from "@/store/addressStore";

const emptyForm = {
  fullName: "",
  phone: "",
  addressLine: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
};

export default function AddressesPage() {
  const addresses = useAddressStore((state) => state.addresses);
  const addAddress = useAddressStore((state) => state.addAddress);
  const updateAddress = useAddressStore((state) => state.updateAddress);
  const deleteAddress = useAddressStore((state) => state.deleteAddress);
  const setDefaultAddress = useAddressStore(
    (state) => state.setDefaultAddress
  );

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (editingId) {
      updateAddress(editingId, form);
      setMessage("Address updated successfully!");
    } else {
      addAddress(form);
      setMessage("Address added successfully!");
    }

    setForm(emptyForm);
    setEditingId(null);
  }

  function handleEdit(address) {
    const { id, isDefault, ...addressDetails } = address;
    setForm(addressDetails);
    setEditingId(id);
    setMessage("");
  }

  function handleCancel() {
    setForm(emptyForm);
    setEditingId(null);
    setMessage("");
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-gray-900">
          My Addresses
        </h1>
        <p className="mt-2 text-gray-500">
          Manage your shipping addresses.
        </p>

        <section className="mt-8 rounded-xl bg-white p-6 shadow sm:p-8">
          <h2 className="mb-6 text-xl font-semibold text-gray-900">
            {editingId ? "Edit Address" : "Add a New Address"}
          </h2>

          <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
            {[
              ["fullName", "Full Name"],
              ["phone", "Phone Number"],
              ["addressLine", "Street Address"],
              ["city", "City"],
              ["state", "State"],
              ["postalCode", "Postal Code"],
              ["country", "Country"],
            ].map(([name, label]) => (
              <div key={name}>
                <label
                  htmlFor={name}
                  className="mb-2 block font-medium text-gray-700"
                >
                  {label}
                </label>
                <input
                  id={name}
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none"
                  placeholder={`Enter ${label.toLowerCase()}`}
                />
              </div>
            ))}

            <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
              <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
              >
                {editingId ? "Update Address" : "Save Address"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          {message && (
            <p role="status" className="mt-4 text-sm text-green-600">
              {message}
            </p>
          )}
        </section>

        <section className="mt-10">
          <h2 className="mb-5 text-xl font-semibold text-gray-900">
            Saved Addresses ({addresses.length})
          </h2>

          {addresses.length === 0 ? (
            <div className="rounded-xl bg-white p-8 text-center shadow">
              <p className="text-gray-500">
                You haven&apos;t saved any addresses yet.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {addresses.map((address) => (
                <article
                  key={address.id}
                  className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-gray-900">
                      {address.fullName}
                    </h3>
                    {address.isDefault && (
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                        Default
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {address.addressLine}<br />
                    {address.city}, {address.state} - {address.postalCode}<br />
                    {address.country}<br />
                    Phone: {address.phone}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      onClick={() => handleEdit(address)}
                      className="text-sm font-semibold text-indigo-600 hover:underline"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => {
                        deleteAddress(address.id);
                        setMessage("Address deleted.");
                      }}
                      className="text-sm font-semibold text-red-600 hover:underline"
                    >
                      Delete
                    </button>

                    {!address.isDefault && (
                      <button
                        onClick={() => setDefaultAddress(address.id)}
                        className="text-sm font-semibold text-gray-700 hover:underline"
                      >
                        Set as Default
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
