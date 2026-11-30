"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getProducts } from "@/services/productService";
import { formatPrice } from "@/utils/formatPrice";

const demoOrders = [
  { id: "SS-1042", customer: "Aarav Sharma", total: 2499, status: "Delivered" },
  { id: "SS-1041", customer: "Diya Rao", total: 5299, status: "Processing" },
  { id: "SS-1040", customer: "Kabir Nair", total: 1299, status: "Shipped" },
  { id: "SS-1039", customer: "Ananya Iyer", total: 799, status: "Pending" },
];

export default function AdminPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getProducts(100)
      .then((data) => {
        if (active) setProducts(data.products || []);
      })
      .catch(() => {
        if (active) setError("Could not load product data. Please refresh.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const categories = useMemo(() => {
    const counts = {};
    products.forEach((product) => {
      counts[product.category] = (counts[product.category] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [products]);

  const inventoryValue = products.reduce((sum, product) => sum + product.price, 0);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">ShopSphere AI</p>
            <h1 className="mt-1 text-3xl font-bold text-slate-900">Admin dashboard</h1>
            <p className="mt-2 text-slate-600">Demo overview of store activity and catalogue data.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/" className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 hover:bg-slate-100">View store</Link>
            <Link href="/login" className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">Demo login</Link>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <strong>Demo mode:</strong> this dashboard uses sample order figures and public catalogue data. It is not connected to a production database or protected by server-side admin authentication.
        </div>

        {error && <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}

        <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            ["Catalogue products", loading ? "…" : products.length.toString(), "Loaded from the product API"],
            ["Sample orders", demoOrders.length.toString(), "Illustrative order records"],
            ["Sample revenue", formatPrice(demoOrders.reduce((sum, order) => sum + order.total, 0)), "Not real transaction data"],
            ["Catalogue price total", loading ? "…" : formatPrice(inventoryValue), "Sum of listed item prices"],
          ].map(([label, value, note]) => (
            <article key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">{label}</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
              <p className="mt-1 text-xs text-slate-500">{note}</p>
            </article>
          ))}
        </section>

        <div className="mt-7 grid gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Recent sample orders</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b text-slate-500"><tr><th className="py-3 pr-3">Order</th><th className="py-3 pr-3">Customer</th><th className="py-3 pr-3">Total</th><th className="py-3">Status</th></tr></thead>
                <tbody>
                  {demoOrders.map((order) => (
                    <tr key={order.id} className="border-b last:border-0">
                      <td className="py-3 pr-3 font-medium">{order.id}</td>
                      <td className="py-3 pr-3">{order.customer}</td>
                      <td className="py-3 pr-3">{formatPrice(order.total)}</td>
                      <td className="py-3"><span className="rounded-full bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-700">{order.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">Catalogue by category</h2>
            {loading ? <p className="mt-4 text-slate-500">Loading categories…</p> : (
              <ul className="mt-4 space-y-4">
                {categories.map(([category, count]) => (
                  <li key={category}>
                    <div className="mb-1 flex justify-between gap-3 text-sm"><span className="capitalize text-slate-700">{category.replaceAll("-", " ")}</span><strong>{count}</strong></div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-indigo-600" style={{ width: `${Math.max(5, (count / Math.max(...categories.map((item) => item[1]))) * 100)}%` }} /></div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <section className="mt-7 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Admin shortcuts</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200" href="/products">Browse catalogue</Link>
            <Link className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200" href="/orders">Customer orders page</Link>
            <Link className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200" href="/account">Customer account</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
