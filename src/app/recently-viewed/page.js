
import RecentlyViewed from "@/features/recommendations/RecentlyViewed";

export default function RecentlyViewedPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 pt-10">
        <h1 className="text-3xl font-bold text-gray-900">
          Your Recently Viewed Products
        </h1>
        <p className="mt-2 text-gray-600">
          Products you have explored recently.
        </p>
      </div>

      <RecentlyViewed />
    </main>
  );
}
