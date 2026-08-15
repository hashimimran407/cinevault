export default function MovieDetailLoading() {
  return (
    <div className="min-h-screen bg-[#0B0F19] animate-pulse">
      {/* Backdrop skeleton */}
      <div className="h-[60vh] min-h-[400px] bg-white/5 relative" />

      {/* Content Skeleton */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-40 relative z-10 pb-16">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="hidden md:block w-56 aspect-[2/3] rounded-2xl bg-white/10 flex-shrink-0" />
          <div className="flex-1 space-y-4 pt-28">
            <div className="h-10 w-2/3 rounded-xl bg-white/10" />
            <div className="h-5 w-1/3 rounded-lg bg-white/5" />
            <div className="h-20 w-full rounded-xl bg-white/5" />
            <div className="flex gap-3 pt-2">
              <div className="h-12 w-36 rounded-xl bg-white/10" />
              <div className="h-12 w-36 rounded-xl bg-white/5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
