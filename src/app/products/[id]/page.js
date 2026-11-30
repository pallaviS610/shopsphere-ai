
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useProduct } from "@/hooks/useProducts";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useRecentlyViewedStore } from "@/store/recentlyViewedStore";
import { formatPrice } from "@/utils/formatPrice";
import SimilarProducts from "@/features/recommendations/SimilarProducts";
import FrequentlyBoughtTogether from "@/features/recommendations/FrequentlyBoughtTogether";
import ProductReviewForm from "@/features/review/ProductReviewForm";

export default function ProductDetails() {
  const params = useParams();
  const id = params.id;

  const { data: product, isLoading, isError } = useProduct(id);

  const addToCart = useCartStore((state) => state.addToCart);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const wishlistItems = useWishlistStore((state) => state.items);

  const addRecentlyViewed = useRecentlyViewedStore(
    (state) => state.addRecentlyViewed
  );

  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product);
    }
  }, [product, addRecentlyViewed]);

  const isWishlisted = wishlistItems.some(
    (item) => item.id === product?.id
  );

  if (isLoading) {
    return <p className="p-10 text-center">Loading product...</p>;
  }

  if (isError || !product) {
    return (
      <div className="p-10 text-center">
        <p>Unable to load this product.</p>
        <Link href="/products" className="text-indigo-600 underline">
          Back to Products
        </Link>
      </div>
    );
  }

  const images = product.images?.length
    ? product.images
    : [product.thumbnail];

  const activeImage = selectedImage || product.thumbnail;

  function handleAddToCart() {
    addToCart(product, quantity);
  }

  return (
    <>
      <main className="min-h-screen bg-gray-50 p-6">
        <Link href="/products" className="text-indigo-600 underline">
          ← Back to Products
        </Link>

        <div className="mx-auto mt-8 grid max-w-5xl gap-10 rounded-xl bg-white p-6 shadow-md md:grid-cols-2">
          <div>
            <Image
              src={activeImage}
              alt={product.title}
              width={800}
              height={320}
              className="h-80 w-full rounded-lg object-contain"
            />

            <div className="mt-4 flex flex-wrap gap-3">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(image)}
                  className="rounded border p-1"
                  aria-label={`View product image ${index + 1}`}
                >
                  <Image
                    src={image}
                    alt=""
                    width={64}
                    height={64}
                    className="h-16 w-16 object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm capitalize text-gray-500">
              {product.brand || "Brand unavailable"} | {product.category}
            </p>

            <h1 className="mt-2 text-3xl font-bold">{product.title}</h1>

            <p className="mt-3 text-yellow-600">
              ⭐ {product.rating} / 5 ({product.reviews?.length || 0} reviews)
            </p>

            <p className="mt-4 text-2xl font-bold text-indigo-700">
              {formatPrice(product.price)}
            </p>

            <p className="mt-4 text-gray-700">{product.description}</p>

            <p className="mt-4 font-semibold">
              Stock:{" "}
              {product.stock > 0
                ? `${product.stock} available`
                : "Out of stock"}
            </p>

            <div className="mt-6">
              <p className="mb-2 font-semibold">Quantity</p>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="rounded border px-4 py-2 disabled:opacity-40"
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span className="font-semibold">{quantity}</span>

                <button
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock, q + 1))
                  }
                  disabled={quantity >= product.stock}
                  className="rounded border px-4 py-2 disabled:opacity-40"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock <= 0}
                  className="rounded-lg bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700 disabled:bg-gray-400"
                >
                  {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className="rounded-lg border border-indigo-600 px-6 py-3 text-indigo-600 hover:bg-indigo-50"
                >
                  {isWishlisted
                    ? "♥ Remove from Wishlist"
                    : "♡ Add to Wishlist"}
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-2 border-t pt-4 text-sm text-gray-600">
              <p>
                Shipping: {product.shippingInformation || "Information unavailable"}
              </p>
              <p>
                Return Policy: {product.returnPolicy || "Information unavailable"}
              </p>
              <p>
                Warranty: {product.warrantyInformation || "Information unavailable"}
              </p>
            </div>
          </div>
        </div>
      </main>

      <SimilarProducts currentProduct={product} />

      <FrequentlyBoughtTogether currentProduct={product} />

      <ProductReviewForm productId={product.id} />
    </>
  );
}
