
"use client";

import { useState } from "react";
import { useReviewStore } from "@/store/reviewStore";

export default function ProductReviewForm({ productId }) {
  const reviews = useReviewStore((state) => state.reviews);
  const addReview = useReviewStore((state) => state.addReview);
  const updateReview = useReviewStore((state) => state.updateReview);

  const existingReview = reviews.find(
    (review) => review.productId === productId
  );

  const [rating, setRating] = useState(existingReview?.rating || 0);
  const [comment, setComment] = useState(existingReview?.comment || "");
  const [editing, setEditing] = useState(!existingReview);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (rating < 1 || rating > 5) {
      setMessage("Please select a rating.");
      return;
    }

    if (!comment.trim()) {
      setMessage("Please write a review.");
      return;
    }

    const reviewData = {
      productId,
      rating,
      comment: comment.trim(),
    };

    if (existingReview) {
      updateReview(existingReview.id, reviewData);
      setMessage("Your review has been updated!");
    } else {
      addReview(reviewData);
      setMessage("Your review has been submitted!");
    }

    setEditing(false);
  }

  return (
    <section className="mx-auto mt-8 max-w-5xl rounded-xl bg-white p-6 shadow">
      <h2 className="text-2xl font-bold text-gray-900">
        Write a Product Review
      </h2>

      {existingReview && !editing ? (
        <div className="mt-5">
          <p className="text-lg text-yellow-500">
            {"★".repeat(existingReview.rating)}
            {"☆".repeat(5 - existingReview.rating)}
          </p>

          <p className="mt-2 text-gray-700">
            {existingReview.comment}
          </p>

          <button
            type="button"
            onClick={() => {
              setRating(existingReview.rating);
              setComment(existingReview.comment);
              setEditing(true);
              setMessage("");
            }}
            className="mt-4 rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700"
          >
            Edit Review
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5">
          <label className="mb-2 block font-medium text-gray-700">
            Your Rating
          </label>

          <div className="mb-5 flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => {
                  setRating(star);
                  setMessage("");
                }}
                aria-label={`Rate ${star} out of 5 stars`}
                className={`text-3xl ${
                  star <= rating ? "text-yellow-500" : "text-gray-300"
                }`}
              >
                ★
              </button>
            ))}
          </div>

          <label
            htmlFor="review-comment"
            className="mb-2 block font-medium text-gray-700"
          >
            Your Review
          </label>

          <textarea
            id="review-comment"
            value={comment}
            onChange={(event) => {
              setComment(event.target.value);
              setMessage("");
            }}
            rows={4}
            maxLength={1000}
            placeholder="Share your experience with this product..."
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none"
          />

          <p className="mt-1 text-right text-sm text-gray-500">
            {comment.length}/1000 characters
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              {existingReview ? "Update Review" : "Submit Review"}
            </button>

            {existingReview && (
              <button
                type="button"
                onClick={() => {
                  setRating(existingReview.rating);
                  setComment(existingReview.comment);
                  setEditing(false);
                  setMessage("");
                }}
                className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      {message && (
        <p role="status" className="mt-4 text-sm text-indigo-600">
          {message}
        </p>
      )}
    </section>
  );
}
