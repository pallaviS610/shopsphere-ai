
"use client";

import Link from "next/link";
import { useReviewStore } from "@/store/reviewStore";

export default function CustomerReviewsPage() {
  const reviews = useReviewStore((state) => state.reviews);
  const deleteReview = useReviewStore((state) => state.deleteReview);

  function handleDelete(reviewId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (confirmed) {
      deleteReview(reviewId);
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900">
        My Reviews
      </h1>

      <p className="mt-2 text-gray-600">
        View and manage the reviews you have submitted.
      </p>

      {reviews.length === 0 ? (
        <div className="mt-8 rounded-xl bg-white p-8 text-center shadow">
          <h2 className="text-xl font-semibold text-gray-800">
            No reviews yet
          </h2>
          <p className="mt-2 text-gray-600">
            Your submitted product reviews will appear here.
          </p>
          <Link
            href="/products"
            className="mt-5 inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-xl bg-white p-6 shadow"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-semibold text-gray-900">
                  Product #{review.productId}
                </h2>

                <span className="text-sm text-gray-500">
                  {review.date
                    ? new Date(review.date).toLocaleDateString()
                    : ""}
                </span>
              </div>

              <p className="mt-3 text-xl text-yellow-500">
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </p>

              <p className="mt-3 whitespace-pre-wrap text-gray-700">
                {review.comment}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/products/${review.productId}`}
                  className="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700"
                >
                  Edit Review
                </Link>

                <button
                  type="button"
                  onClick={() => handleDelete(review.id)}
                  className="rounded-lg border border-red-300 px-5 py-2 font-semibold text-red-600 hover:bg-red-50"
                >
                  Delete Review
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
