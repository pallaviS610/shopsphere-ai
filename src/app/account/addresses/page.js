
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

const fields = [
  ["fullName", "Full Name"],
  ["phone", "Phone Number"],
  ["addressLine", "Street Address"],
  ["city", "City"],
  ["state", "State"],
  ["postalCode", "PIN Code"],
  ["country", "Country"],
];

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
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  }

  function validateForm(cleanedForm) {
    const newErrors = {};

    fields.forEach(([name]) => {
      if (!cleanedForm[name]) {
        newErrors[name] = "This field is required.";
      }
    });

    if (
      cleanedForm.phone &&
      !/^[6-9]\d{9}$/.test(cleanedForm.phone)
    ) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }

    const address = cleanedForm.addressLine;

    if (
      address &&
      (
        address.length < 5 ||
        !/[a-zA-Z]/.test(address) ||
        !/[0-9]/.test(address) ||
        /@|gmail\.com|yahoo\.com|hotmail\.com/i.test(address)
      )
    ) {
      newErrors.addressLine =
        "Enter a valid street address with a house or building number.";
    }

    if (
      cleanedForm.postalCode &&
      !/^\d{6}$/.test(cleanedForm.postalCode)
    ) {
      newErrors.postalCode = "Enter a valid 6-digit Indian PIN code.";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const cleanedForm = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [
        key,
        value.trim(),
      ])
    );

    const validationErrors = validateForm(cleanedForm);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (editingId) {
      updateAddress(editingId, cleanedForm);
    } else {
      addAddress(cleanedForm);
    }

    setForm(emptyForm);
    setEditingId(null);
    setErrors({});
  }

  function handleEdit(address) {
    const { id, isDefault, ...addressDetails } = address;
    setForm(addressDetails);
    setEditingId(id);
    setErrors({});
  }

  function handleCancel() {
    setForm(emptyForm);
    setEditingId(null);
    setErrors({});
  }

  function handleDelete(id) {
    deleteAddress(id);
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
            {fields.map(([name, label]) => (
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
                  type={
                    name === "phone" || name === "postalCode"
                      ? "tel"
                      : "text"
                  }
                  inputMode={
                    name === "phone" || name === "postalCode"
                      ? "numeric"
                      : "text"
                  }
                  maxLength={
                    name === "phone"
                      ? 10
                      : name === "postalCode"
                        ? 6
                        : undefined
                  }
                  value={form[name]}
                  onChange={handleChange}
                  className={`w-full rounded-lg border px-4 py-3 focus:outline-none ${
                    errors[name]
                      ? "border-red-500 focus:border-red-500"
                      : "border-gray-300 focus:border-indigo-500"
                  }`}
                  placeholder={`Enter ${label.toLowerCase()}`}
                />

                {errors[name] && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors[name]}
                  </p>
                )}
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
                    {address.addressLine}
                    <br />
                    {address.city}, {address.state} - {address.postalCode}
                    <br />
                    {address.country}
                    <br />
                    Phone: {address.phone}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleEdit(address)}
                      className="text-sm font-semibold text-indigo-600 hover:underline"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(address.id)}
                      className="text-sm font-semibold text-red-600 hover:underline"
                    >
                      Delete
                    </button>

                    {!address.isDefault && (
                      <button
                        type="button"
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
