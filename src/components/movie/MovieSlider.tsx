"use client";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { TMDBMovie } from "@/lib/tmdb";
import { MovieCard } from "./MovieCard";
import { SkeletonCard } from "@/components/ui/SkeletonCard";

interface MovieSliderProps {
  title: string;
  items?: TMDBMovie[];
  mediaType?: "movie" | "tv";
  loading?: boolean;
  viewAllHref?: string;
}

export function MovieSlider({ title, items, mediaType, loading, viewAllHref }: MovieSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.75;
    el.scrollBy({ left: direction === "left" ? -amount : amount, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setShowLeft(el.scrollLeft > 10);
    setShowRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  };

  return (
    <section className="relative group/slider select-none">
      <div className="flex items-center justify-between px-4 md:px-8 mb-3.5">
        <h2 className="text-white font-bold text-lg md:text-xl tracking-tight">{title}</h2>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="text-[#E50914] text-xs sm:text-sm font-semibold hover:underline opacity-80 hover:opacity-100 transition-opacity"
          >
            See all
          </Link>
        )}
      </div>

      <div className="relative">
        {/* Left Arrow */}
        {showLeft && (
          <>
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0B0F19] to-transparent z-10 pointer-events-none" />
            <button
              onClick={() => scroll("left")}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#E50914] hover:border-[#E50914] transition-all duration-200 opacity-0 group-hover/slider:opacity-100 active:scale-90 shadow-xl"
              aria-label="Scroll left"
            >
              <ChevronLeft size={22} />
            </button>
          </>
        )}

        {/* Right Arrow */}
        {showRight && (
          <>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0B0F19] to-transparent z-10 pointer-events-none" />
            <button
              onClick={() => scroll("right")}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#E50914] hover:border-[#E50914] transition-all duration-200 opacity-0 group-hover/slider:opacity-100 active:scale-90 shadow-xl"
              aria-label="Scroll right"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

        {/* Slider Track */}
        <div
          ref={scrollRef}
          onScroll={onScroll}
          className="flex gap-4 overflow-x-auto scrollbar-hide px-4 md:px-8 pb-3 pt-1 will-change-scroll transform-gpu"
          style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
        >
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
            : items?.map((item, i) => (
                <div
                  key={item.id}
                  style={{ scrollSnapAlign: "start" }}
                  className="flex-shrink-0"
                >
                  <MovieCard item={item} mediaType={mediaType} priority={i < 4} />
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
