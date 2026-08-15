"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Play, Plus, Check, Star } from "lucide-react";
import { posterUrl, getTitle, getReleaseDate, formatYear, cn } from "@/lib/utils";
import { TMDBMovie } from "@/lib/tmdb";
import { useWatchlist } from "@/hooks/useWatchlist";

interface MovieCardProps {
  item: TMDBMovie;
  mediaType?: "movie" | "tv";
  priority?: boolean;
}

export function MovieCard({ item, mediaType, priority = false }: MovieCardProps) {
  const [imgError, setImgError] = useState(false);
  const { toggle, isInList } = useWatchlist();
  const type = mediaType || item.media_type || (item.title ? "movie" : "tv");
  const inList = isInList(item.id, type);
  const title = getTitle(item);
  const year = formatYear(getReleaseDate(item));
  const rating = item.vote_average ? item.vote_average.toFixed(1) : "";
  const href = `/${type}/${item.id}`;

  return (
    <div className="relative flex-shrink-0 w-[150px] sm:w-[170px] md:w-[190px] group cursor-pointer transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.03] transform-gpu will-change-transform select-none">
      <Link href={href} className="block">
        <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-[#161D2F] border border-white/5 shadow-md group-hover:shadow-2xl group-hover:shadow-[#E50914]/20 group-hover:border-white/20 transition-all duration-300">
          <Image
            src={imgError ? "/placeholder-poster.jpg" : posterUrl(item.poster_path)}
            alt={title}
            fill
            sizes="(max-width: 640px) 150px, (max-width: 768px) 170px, 190px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-108 transform-gpu"
            priority={priority}
            onError={() => setImgError(true)}
          />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out flex flex-col justify-end p-3 gap-2">
            <div className="flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-[#E50914] flex items-center justify-center shadow-lg shadow-[#E50914]/50 translate-y-3 group-hover:translate-y-0 transition-transform duration-300 ease-out">
                <Play size={18} className="ml-0.5 text-white fill-white" />
              </div>
            </div>

            {rating && (
              <div className="flex items-center gap-1 text-[#F59E0B] text-xs font-bold">
                <Star size={11} className="fill-[#F59E0B]" />
                <span>{rating}</span>
              </div>
            )}
          </div>

          {/* Watchlist button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggle(item, type);
            }}
            className={cn(
              "absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center",
              "opacity-0 group-hover:opacity-100 transition-all duration-200 active:scale-90",
              "backdrop-blur-md border shadow-lg",
              inList
                ? "bg-[#E50914] border-[#E50914] text-white"
                : "bg-black/60 border-white/30 text-white hover:border-white hover:bg-black/80"
            )}
            title={inList ? "Remove from watchlist" : "Add to watchlist"}
          >
            {inList ? <Check size={13} /> : <Plus size={13} />}
          </button>
        </div>
      </Link>

      {/* Meta */}
      <div className="mt-2.5 px-1">
        <Link href={href}>
          <p className="text-white/90 text-xs font-semibold truncate group-hover:text-white transition-colors">
            {title}
          </p>
        </Link>
        <p className="text-white/40 text-[11px] font-medium mt-0.5">{year}</p>
      </div>
    </div>
  );
}
