"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Plus, Check, Star, ChevronLeft, ChevronRight, Info } from "lucide-react";
import { TMDBMovie } from "@/lib/tmdb";
import { backdropUrl, getTitle, getReleaseDate, formatYear, cn } from "@/lib/utils";
import { useWatchlist } from "@/hooks/useWatchlist";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SkeletonHero } from "@/components/ui/SkeletonCard";

interface HeroBannerProps {
  items: TMDBMovie[];
  loading?: boolean;
}

export function HeroBanner({ items, loading }: HeroBannerProps) {
  const [current, setCurrent] = useState(0);
  const { toggle, isInList } = useWatchlist();

  const slides = items.slice(0, 5);

  const nextSlide = useCallback(() => {
    if (!slides.length) return;
    setCurrent((c) => (c + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    if (!slides.length) return;
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, [slides.length]);

  // Auto-play slideshow every 7 seconds
  useEffect(() => {
    if (!slides.length) return;
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [slides.length, nextSlide]);

  if (loading || !items.length) return <SkeletonHero />;

  return (
    <div className="relative w-full h-[85vh] min-h-[520px] overflow-hidden bg-[#0B0F19] select-none">
      {/* 60fps GPU-Accelerated Backdrop Cross-fade Layers */}
      {slides.map((slide, index) => {
        const isActive = index === current;
        const title = getTitle(slide);
        return (
          <div
            key={slide.id || index}
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-in-out transform-gpu will-change-[opacity]",
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            )}
          >
            {slide.backdrop_path && (
              <Image
                src={backdropUrl(slide.backdrop_path, "original")}
                alt={title}
                fill
                priority={index <= 1}
                sizes="100vw"
                className="object-cover object-center"
              />
            )}
            {/* Cinematic Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19] via-[#0B0F19]/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-[#0B0F19]/30" />
          </div>
        );
      })}

      {/* Slide Text Content Layers with Smooth CSS Fade & Slide */}
      {slides.map((slide, index) => {
        const isActive = index === current;
        const title = getTitle(slide);
        const year = formatYear(getReleaseDate(slide));
        const rating = slide.vote_average?.toFixed(1);
        const mediaType = slide.media_type || (slide.title ? "movie" : "tv");
        const inList = isInList(slide.id, mediaType);

        return (
          <div
            key={`content-${slide.id || index}`}
            className={cn(
              "absolute inset-0 z-20 flex flex-col justify-end pb-16 md:pb-20 px-8 md:px-16 max-w-3xl transition-all duration-500 ease-out transform-gpu",
              isActive
                ? "opacity-100 translate-y-0 pointer-events-auto"
                : "opacity-0 translate-y-4 pointer-events-none"
            )}
          >
            <div className="space-y-4">
              {/* Badges */}
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="quality">{mediaType === "movie" ? "Movie" : "Series"}</Badge>
                {year && <Badge variant="year">{year}</Badge>}
                {rating && parseFloat(rating) > 0 && (
                  <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[#F59E0B] text-xs font-bold">
                    <Star size={13} className="fill-[#F59E0B]" />
                    <span>{rating}</span>
                  </div>
                )}
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-tight drop-shadow-2xl">
                {title}
              </h1>

              {/* Overview */}
              {slide.overview && (
                <p className="text-white/75 text-sm md:text-base leading-relaxed line-clamp-3 max-w-xl drop-shadow">
                  {slide.overview}
                </p>
              )}

              {/* Actions */}
              <div className="flex items-center gap-3 pt-2 flex-wrap">
                <Link href={`/watch/${mediaType}/${slide.id}`}>
                  <Button size="lg" className="shadow-lg shadow-[#E50914]/40">
                    <Play size={18} className="fill-white" />
                    Watch Now
                  </Button>
                </Link>
                <Link href={`/${mediaType}/${slide.id}`}>
                  <Button variant="ghost" size="lg" className="border border-white/15 bg-white/5 backdrop-blur-md">
                    <Info size={18} />
                    More Info
                  </Button>
                </Link>
                <button
                  onClick={() => toggle(slide, mediaType)}
                  className={cn(
                    "w-12 h-12 rounded-2xl border-2 flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md",
                    inList
                      ? "bg-[#E50914] border-[#E50914] text-white shadow-[#E50914]/30"
                      : "border-white/30 text-white hover:border-white bg-black/40 backdrop-blur-md"
                  )}
                  title={inList ? "Remove from watchlist" : "Add to watchlist"}
                >
                  {inList ? <Check size={18} /> : <Plus size={18} />}
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {/* Slide Navigation Indicator Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-30">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              i === current ? "w-8 bg-[#E50914] shadow-lg shadow-[#E50914]/50" : "w-2 bg-white/30 hover:bg-white/60"
            )}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Smooth Arrow Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#E50914] hover:border-[#E50914] transition-all duration-200 active:scale-90 shadow-xl"
        aria-label="Previous Slide"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#E50914] hover:border-[#E50914] transition-all duration-200 active:scale-90 shadow-xl"
        aria-label="Next Slide"
      >
        <ChevronRight size={22} />
      </button>
    </div>
  );
}
