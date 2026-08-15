"use client";
import { useState, useEffect } from "react";
import { tmdb, TMDBSeason } from "@/lib/tmdb";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ChevronDown, Play, Clock } from "lucide-react";
import { posterUrl, formatRuntime, cn } from "@/lib/utils";

interface Props {
  tvId: number;
  seasons: { season_number: number; name: string; episode_count: number }[];
}

export function TVEpisodePickerTMDB({ tvId, seasons }: Props) {
  const router = useRouter();
  const validSeasons = seasons.filter((s) => s.season_number > 0);
  const [selectedSeason, setSelectedSeason] = useState(validSeasons[0]?.season_number || 1);
  const [seasonData, setSeasonData] = useState<TMDBSeason | null>(null);
  const [loading, setLoading] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    tmdb.seasonDetails(tvId, selectedSeason)
      .then(setSeasonData)
      .catch(() => setSeasonData(null))
      .finally(() => setLoading(false));
  }, [tvId, selectedSeason]);

  return (
    <div className="space-y-4">
      {/* Season Selector Dropdown */}
      <div className="relative inline-block">
        <button
          onClick={() => setDropdownOpen((v) => !v)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#161D2F] border border-white/10 text-white font-semibold text-sm hover:border-white/30 transition-all min-w-[160px] justify-between"
        >
          <span>
            {validSeasons.find((s) => s.season_number === selectedSeason)?.name || `Season ${selectedSeason}`}
          </span>
          <ChevronDown size={16} className={cn("transition-transform", dropdownOpen && "rotate-180")} />
        </button>

        {dropdownOpen && (
          <div className="absolute top-full left-0 mt-1 z-30 bg-[#1E293B] border border-white/10 rounded-xl shadow-2xl overflow-hidden min-w-[160px] max-h-60 overflow-y-auto">
            {validSeasons.map((s) => (
              <button
                key={s.season_number}
                onClick={() => {
                  setSelectedSeason(s.season_number);
                  setDropdownOpen(false);
                }}
                className={cn(
                  "w-full text-left px-4 py-2.5 text-sm transition-colors block",
                  s.season_number === selectedSeason
                    ? "bg-[#E50914] text-white font-bold"
                    : "text-white/80 hover:bg-white/10"
                )}
              >
                {s.name}
                <span className="text-xs ml-2 opacity-50">({s.episode_count} eps)</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Episodes List */}
      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 rounded-xl bg-white/5 skeleton-shimmer" />
          ))}
        </div>
      ) : seasonData?.episodes && seasonData.episodes.length > 0 ? (
        <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
          {seasonData.episodes.map((ep) => (
            <button
              key={ep.id}
              onClick={() => router.push(`/watch/tv/${tvId}?season=${selectedSeason}&episode=${ep.episode_number}`)}
              className="w-full flex gap-3.5 p-3 rounded-xl bg-[#161D2F] border border-white/5 hover:border-white/20 hover:bg-[#1E293B] text-left transition-all group"
            >
              <div className="relative w-28 sm:w-36 flex-shrink-0 rounded-lg overflow-hidden aspect-video bg-[#0B0F19]">
                {ep.still_path ? (
                  <Image
                    src={posterUrl(ep.still_path, "w342")}
                    alt={ep.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Play size={20} className="text-white/20" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <Play size={18} className="text-white fill-white" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-white/40 text-xs font-mono">
                  E{String(ep.episode_number).padStart(2, "0")}
                </span>
                <p className="text-white text-sm font-semibold truncate group-hover:text-[#E50914] transition-colors">
                  {ep.name}
                </p>
                {ep.runtime && (
                  <p className="text-white/40 text-xs flex items-center gap-1 mt-0.5">
                    <Clock size={10} />
                    {formatRuntime(ep.runtime)}
                  </p>
                )}
                <p className="text-white/50 text-xs line-clamp-2 mt-1 hidden sm:block">
                  {ep.overview}
                </p>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <p className="text-white/40 text-sm">No episodes found for this season.</p>
      )}
    </div>
  );
}
