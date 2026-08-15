"use client";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Bookmark, Trash2, Play, Star, Film } from "lucide-react";
import { useWatchlist } from "@/hooks/useWatchlist";
import { posterUrl, formatYear, ratingColor } from "@/lib/utils";

export default function WatchlistPage() {
  const { items, remove } = useWatchlist();

  return (
    <div className="min-h-screen bg-[#0B0F19] pb-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E50914]/20 flex items-center justify-center">
              <Bookmark size={20} className="text-[#E50914]" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-white">My Watchlist</h1>
              <p className="text-white/40 text-sm">{items.length} title{items.length !== 1 ? "s" : ""} saved</p>
            </div>
          </div>
        </div>

        {/* Grid or Empty */}
        {items.length === 0 ? (
          <motion.div
            className="flex flex-col items-center justify-center py-32 gap-5 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-24 h-24 rounded-full bg-[#161D2F] flex items-center justify-center">
              <Film size={40} className="text-white/20" />
            </div>
            <div>
              <p className="text-white/60 text-xl font-semibold mb-2">Your watchlist is empty</p>
              <p className="text-white/30 text-sm">Start adding movies and shows you want to watch later</p>
            </div>
            <Link
              href="/explore"
              className="mt-2 px-6 py-3 rounded-xl bg-[#E50914] text-white font-semibold hover:bg-[#c0060f] transition-colors"
            >
              Browse Content
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
            <AnimatePresence>
              {items.map((item, i) => (
                <motion.div
                  key={`${item.id}-${item.mediaType}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                  transition={{ delay: i * 0.03 }}
                  className="group relative"
                >
                  {/* Poster & Overlay */}
                  <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-[#161D2F]">
                    <Link href={`/${item.mediaType}/${item.id}`} className="absolute inset-0">
                      <Image
                        src={posterUrl(item.posterPath, "w500")}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </Link>

                    {/* Overlay with Direct Play Action */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 pointer-events-none">
                      <div className="flex items-center justify-center mb-2">
                        <Link
                          href={`/watch/${item.mediaType}/${item.id}`}
                          className="pointer-events-auto"
                        >
                          <div className="w-11 h-11 rounded-full bg-[#E50914] flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                            <Play size={16} className="ml-0.5 fill-white text-white" />
                          </div>
                        </Link>
                      </div>
                      {item.voteAverage > 0 && (
                        <div
                          className="flex items-center gap-1 text-xs font-bold"
                          style={{ color: ratingColor(item.voteAverage) }}
                        >
                          <Star size={10} className="fill-current" />
                          {item.voteAverage.toFixed(1)}
                        </div>
                      )}
                    </div>

                    {/* Type badge */}
                    <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-black/70 text-white/70 text-[10px] font-bold uppercase tracking-wide pointer-events-none">
                      {item.mediaType}
                    </div>
                  </div>

                  {/* Remove button */}
                  <button
                    onClick={() => remove(item.id, item.mediaType)}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 border border-white/20 text-white/60 hover:bg-red-600 hover:border-red-600 hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                    title="Remove from watchlist"
                  >
                    <Trash2 size={12} />
                  </button>

                  {/* Meta */}
                  <div className="mt-2 px-0.5">
                    <Link href={`/${item.mediaType}/${item.id}`}>
                      <p className="text-white/90 text-xs font-medium truncate hover:text-white transition-colors">
                        {item.title}
                      </p>
                    </Link>
                    <p className="text-white/40 text-xs">{formatYear(item.releaseDate)}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
