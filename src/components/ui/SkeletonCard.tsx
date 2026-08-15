export function SkeletonCard() {
  return (
    <div className="flex-shrink-0 w-[150px] sm:w-[170px] md:w-[190px]">
      <div className="aspect-[2/3] rounded-xl bg-white/5 skeleton-shimmer" />
      <div className="mt-2 space-y-1.5">
        <div className="h-3 w-3/4 rounded bg-white/5 skeleton-shimmer" />
        <div className="h-2.5 w-1/2 rounded bg-white/5 skeleton-shimmer" />
      </div>
    </div>
  );
}

export function SkeletonHero() {
  return (
    <div className="relative w-full h-[85vh] bg-[#0B0F19]">
      <div className="absolute inset-0 skeleton-shimmer opacity-30" />
      <div className="absolute bottom-16 left-8 md:left-16 space-y-4 max-w-xl">
        <div className="h-5 w-32 rounded-full bg-white/10 skeleton-shimmer" />
        <div className="h-12 w-80 rounded-lg bg-white/10 skeleton-shimmer" />
        <div className="space-y-2">
          <div className="h-4 w-full rounded bg-white/10 skeleton-shimmer" />
          <div className="h-4 w-5/6 rounded bg-white/10 skeleton-shimmer" />
          <div className="h-4 w-4/6 rounded bg-white/10 skeleton-shimmer" />
        </div>
        <div className="flex gap-3 pt-2">
          <div className="h-12 w-36 rounded-xl bg-white/10 skeleton-shimmer" />
          <div className="h-12 w-36 rounded-xl bg-white/10 skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="space-y-3 px-4 md:px-8">
      <div className="h-6 w-48 rounded bg-white/10 skeleton-shimmer" />
      <div className="flex gap-3 overflow-hidden">
        {Array.from({ length: 7 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}

export function SkeletonDetailPage() {
  return (
    <div className="min-h-screen bg-[#0B0F19] animate-pulse">
      <div className="h-[60vh] skeleton-shimmer" />
      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-32 relative z-10 flex gap-8">
        <div className="hidden md:block w-56 h-80 rounded-xl bg-white/10 flex-shrink-0 skeleton-shimmer" />
        <div className="flex-1 space-y-4 pt-40">
          <div className="h-10 w-64 rounded bg-white/10 skeleton-shimmer" />
          <div className="h-5 w-48 rounded bg-white/10 skeleton-shimmer" />
          <div className="flex gap-2">
            {[80, 60, 70].map((w, i) => (
              <div key={i} className={`h-6 w-${w > 60 ? "20" : "16"} rounded-full bg-white/10 skeleton-shimmer`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
