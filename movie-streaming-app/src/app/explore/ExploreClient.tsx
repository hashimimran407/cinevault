"use client";
import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { tmdb, TMDBMovie, TMDBGenre } from "@/lib/tmdb";
import { useDebounce } from "@/hooks/useDebounce";
import { MovieCard } from "@/components/movie/MovieCard";
import { SkeletonCard } from "@/components/ui/SkeletonCard";
import { cn } from "@/lib/utils";

const SORT_OPTIONS = [
  { value: "popularity.desc", label: "Most Popular" },
  { value: "vote_average.desc", label: "Highest Rated" },
  { value: "primary_release_date.desc", label: "Newest First" },
  { value: "primary_release_date.asc", label: "Oldest First" },
];

const YEAR_OPTIONS = [
  { value: "", label: "All Years" },
  ...Array.from({ length: 12 }, (_, i) => {
    const y = new Date().getFullYear() - i;
    return { value: String(y), label: String(y) };
  }),
];

export default function ExploreClient() {
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") || searchParams.get("query") || "");
  const [mediaType, setMediaType] = useState<"all" | "movie" | "tv">(
    (searchParams.get("type") as any) || "all"
  );
  const [selectedGenres, setSelectedGenres] = useState<number[]>(
    searchParams.get("genre") ? [Number(searchParams.get("genre"))] : []
  );
  const [sort, setSort] = useState(searchParams.get("sort") || "popularity.desc");
  const [year, setYear] = useState(searchParams.get("year") || "");
  const [page, setPage] = useState(1);
  const [results, setResults] = useState<TMDBMovie[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);
  const [genres, setGenres] = useState<TMDBGenre[]>([]);

  const debouncedQuery = useDebounce(query, 400);

  // Load genres once
  useEffect(() => {
    Promise.all([tmdb.genres("movie").catch(() => ({ genres: [] })), tmdb.genres("tv").catch(() => ({ genres: [] }))]).then(([mg, tg]) => {
      const merged = [...mg.genres, ...tg.genres].filter(
        (g, i, arr) => arr.findIndex((x) => x.id === g.id) === i
      );
      setGenres(merged);
    });
  }, []);

  const fetchResults = useCallback(async (pg = 1, replace = false) => {
    setLoading(true);
    try {
      let data;
      if (debouncedQuery.trim()) {
        if (mediaType === "all") {
          data = await tmdb.searchMulti(debouncedQuery, pg);
        } else {
          data = await tmdb.searchByType(mediaType as "movie" | "tv", debouncedQuery, pg);
        }
      } else {
        const type = mediaType === "all" ? "movie" : mediaType;
        const params: Record<string, string> = {
          sort_by: sort,
          page: String(pg),
          "vote_count.gte": "30",
        };
        if (selectedGenres.length) params.with_genres = selectedGenres.join(",");
        if (year) params.primary_release_year = year;
        data = await tmdb.discover(type as "movie" | "tv", params);
      }
      setResults((prev) => (replace ? data.results : [...prev, ...data.results]));
      setTotalPages(data.total_pages);
    } catch {
      if (replace) setResults([]);
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery, mediaType, sort, selectedGenres, year]);

  useEffect(() => {
    setPage(1);
    fetchResults(1, true);
  }, [debouncedQuery, mediaType, sort, selectedGenres, year, fetchResults]);

  const loadMore = () => {
    const next = page + 1;
    setPage(next);
    fetchResults(next, false);
  };

  const toggleGenre = (id: number) =>
    setSelectedGenres((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );

  const mediaTypeLabel: Record<string, string> = { all: "All", movie: "Movies", tv: "TV Shows" };

  return (
    <div className="min-h-screen bg-[#0B0F19] pb-16">
      {/* Sticky header */}
      <div className="bg-[#0B0F19] sticky top-16 z-40 border-b border-white/5 px-4 md:px-8 py-4 space-y-3">
        {/* Search input */}
        <div className="relative max-w-2xl">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies, TV shows (e.g. Inception, Stranger Things)..."
            className="w-full bg-[#161D2F] border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#E50914]/50 transition-colors"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Filter row */}
        <div className="flex flex-wrap items-center gap-2">
          {(["all", "movie", "tv"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setMediaType(t)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                mediaType === t
                  ? "bg-[#E50914] text-white"
                  : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
              )}
            >
              {mediaTypeLabel[t]}
            </button>
          ))}

          <div className="h-5 w-px bg-white/10" />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-[#161D2F] border border-white/10 text-white/70 text-sm rounded-lg px-3 py-1.5 focus:outline-none"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>

          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="bg-[#161D2F] border border-white/10 text-white/70 text-sm rounded-lg px-3 py-1.5 focus:outline-none"
          >
            {YEAR_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>

          <button
            onClick={() => setFilterOpen((v) => !v)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all",
              filterOpen || selectedGenres.length
                ? "bg-[#E50914]/20 text-[#E50914] border border-[#E50914]/30"
                : "bg-white/5 text-white/60 hover:text-white"
            )}
          >
            <SlidersHorizontal size={14} />
            Genres {selectedGenres.length > 0 && `(${selectedGenres.length})`}
          </button>

          {(selectedGenres.length > 0 || query || year || sort !== "popularity.desc") && (
            <button
              onClick={() => {
                setSelectedGenres([]);
                setQuery("");
                setYear("");
                setSort("popularity.desc");
              }}
              className="text-xs text-white/40 hover:text-white underline transition-colors"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Genre chips */}
        <AnimatePresence>
          {filterOpen && (
            <motion.div
              className="flex flex-wrap gap-2 pt-1"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              {genres.map((g) => (
                <button
                  key={g.id}
                  onClick={() => toggleGenre(g.id)}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium border transition-all",
                    selectedGenres.includes(g.id)
                      ? "bg-[#E50914] border-[#E50914] text-white"
                      : "border-white/20 text-white/60 hover:border-white/50 hover:text-white"
                  )}
                >
                  {g.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Results grid */}
      <div className="px-4 md:px-8 mt-6">
        {results.length > 0 ? (
          <>
            <p className="text-white/40 text-sm mb-4">
              {query ? `Results for "${query}"` : "Showing titles"}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {results.map((item, i) => (
                <motion.div
                  key={`${item.id}-${i}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (i % 12) * 0.03 }}
                  className="w-full"
                >
                  <MovieCard item={item} />
                </motion.div>
              ))}
              {loading && Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={`sk-${i}`} />)}
            </div>

            {page < totalPages && !loading && (
              <div className="flex justify-center mt-8">
                <button
                  onClick={loadMore}
                  className="px-8 py-3 rounded-xl bg-[#161D2F] border border-white/10 text-white/70 hover:text-white hover:border-white/30 transition-all font-medium"
                >
                  Load More
                </button>
              </div>
            )}
          </>
        ) : loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {Array.from({ length: 18 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-3xl">🎬</div>
            <p className="text-white/50 text-lg font-medium">No results found</p>
            <p className="text-white/30 text-sm">Try a different search or adjust your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
