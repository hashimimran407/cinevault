"use client";
import Link from "next/link";
import Image from "next/image";
import { Play, Clock } from "lucide-react";
import { useWatchHistory } from "@/hooks/useWatchHistory";
import { posterUrl } from "@/lib/utils";

export function ContinueWatchingRow() {
  const { history } = useWatchHistory();
  if (!history.length) return null;

  return (
    <section className="px-4 md:px-8 space-y-3">
      <h2 className="text-white font-bold text-lg md:text-xl tracking-tight">▶ Continue Watching</h2>
      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
        {history.slice(0, 10).map((item) => (
          <Link
            key={`${item.id}-${item.mediaType}`}
            href={
              item.mediaType === "tv"
                ? `/watch/tv/${item.id}?season=${item.season ?? 1}&episode=${item.episode ?? 1}`
                : `/watch/movie/${item.id}`
            }
            className="flex-shrink-0 w-[200px] group"
          >
            <div className="relative aspect-video rounded-xl overflow-hidden bg-[#161D2F]">
              <Image
                src={posterUrl(item.posterPath, "w342")}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                <div
                  className="h-full bg-[#E50914] transition-all"
                  style={{ width: `${item.progress}%` }}
                />
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <div className="w-12 h-12 rounded-full bg-[#E50914] flex items-center justify-center">
                  <Play size={18} className="fill-white text-white ml-0.5" />
                </div>
              </div>
              {item.episode && (
                <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm rounded-md px-2 py-0.5 text-xs text-white/80">
                  S{item.season}E{item.episode}
                </div>
              )}
            </div>
            <div className="mt-2">
              <p className="text-white/90 text-xs font-medium truncate">{item.title}</p>
              <p className="text-white/40 text-xs flex items-center gap-1">
                <Clock size={10} />
                {item.progress}% watched
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
