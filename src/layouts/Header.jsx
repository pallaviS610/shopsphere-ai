
"use client";

import Link from "next/link";
import {
  ShoppingBag,
  Heart,
  Search,
  Clock,
  UserRound,
  Sparkles,
} from "lucide-react";
import { useCartStore } from "../store/cartStore";
import { useWishlistStore } from "../store/wishlistStore";

export default function Header() {
  const cartCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );

  const wishlistCount = useWishlistStore((state) => state.items.length);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="text-2xl font-bold text-indigo-600">
          ShopSphere<span className="text-gray-900"> AI</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/recently-viewed">Recently Viewed</Link>
          <Link href="/orders">My Orders</Link>
          <Link href="/account">Account</Link>
          <Link href="/admin">Admin</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/assistant"
            title="AI Shopping Assistant"
            className="flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            <Sparkles className="h-4 w-4" />
            <span className="hidden sm:inline">AI Assistant</span>
          </Link>

          <Link href="/search" aria-label="Search products">
            <Search className="h-5 w-5" />
          </Link>

          <Link
            href="/recently-viewed"
            aria-label="Recently viewed products"
            title="Recently Viewed"
          >
            <Clock className="h-5 w-5" />
          </Link>

          <Link href="/account" aria-label="My Account" title="My Account">
            <UserRound className="h-5 w-5" />
          </Link>

          <Link href="/wishlist" className="relative" aria-label="Wishlist">
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -right-2 -top-2 rounded-full bg-red-500 px-1.5 text-xs text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link href="/cart" className="relative" aria-label="Cart">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 rounded-full bg-indigo-600 px-1.5 text-xs text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
