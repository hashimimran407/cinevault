import { SkeletonCard } from "@/components/ui/SkeletonCard";

export default function ExploreLoading() {
  return (
    <div className="min-h-screen bg-[#0B0F19] py-8 px-4 md:px-8 max-w-screen-2xl mx-auto">
      <div className="h-10 w-48 rounded-xl bg-white/10 mb-8 animate-pulse" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {Array.from({ length: 18 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}
