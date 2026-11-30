"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setMessage("Enter both email and password.");
      return;
    }
    // Front-end demonstration only. No credentials are sent or securely verified.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Enter a valid email address.");
      return;
    }
    sessionStorage.setItem("shopsphere-demo-user", JSON.stringify({ email: email.trim() }));
    router.push("/account");
  }

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <Link href="/" className="text-sm font-semibold text-indigo-600">← Back to ShopSphere AI</Link>
        <h1 className="mt-5 text-3xl font-bold text-slate-900">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-600">Sign-in screen for the project demonstration.</p>
        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
          Demo only: this form checks input format in your browser. It does not provide real authentication, password storage, or account security. Do not enter a real password.
        </div>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">Email address</label>
            <input id="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-700">Demo password</label>
            <input id="password" type="password" autoComplete="off" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Any demo text" className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </div>
          {message && <p role="alert" className="text-sm text-red-600">{message}</p>}
          <button type="submit" className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700">Continue to account</button>
        </form>
        <p className="mt-5 text-center text-sm text-slate-600">New here? <Link href="/account" className="font-semibold text-indigo-600 hover:underline">Set up your profile</Link></p>
      </section>
    </main>
  );
}
