import { Suspense } from "react";
import ExploreClient from "./ExploreClient";
import { SkeletonCard } from "@/components/ui/SkeletonCard";

export const metadata = {
  title: "Explore Movies & TV Shows",
  description:
    "Search and discover thousands of movies and TV shows. Filter by genre, year, and rating.",
};

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0B0F19] px-4 md:px-8 pt-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {Array.from({ length: 18 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </div>
      }
    >
      <ExploreClient />
    </Suspense>
  );
}
