export default function Loading() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
      <div className="w-12 h-12 rounded-full border-4 border-[#E50914] border-t-transparent animate-spin shadow-lg shadow-[#E50914]/20" />
      <p className="text-white/40 text-xs font-semibold uppercase tracking-widest animate-pulse">
        Loading CineVault...
      </p>
    </div>
  );
}
