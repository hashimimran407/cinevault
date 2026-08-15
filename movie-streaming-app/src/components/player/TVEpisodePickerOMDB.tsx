"use client";
import { useState, useEffect } from "react";
import { omdb, OMDBSeason } from "@/lib/omdb";
import { useRouter } from "next/navigation";
import { ChevronDown, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  imdbID: string;
  totalSeasons: number;
}

export function TVEpisodePickerOMDB({ imdbID, totalSeasons }: Props) {
  const router = useRouter();
  const [selectedSeason, setSelectedSeason] = useState(1);
  const [seasonData, setSeasonData] = useState<OMDBSeason | null>(null);
  const [loading, setLoading] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    omdb.safe(omdb.season(imdbID, selectedSeason))
      .then((data) => {
        setSeasonData(data);
      })
      .finally(() => setLoading(false));
  }, [imdbID, selectedSeason]);

  const seasonsList = Array.from({ length: totalSeasons }, (_, i) => i + 1);

  return (
    <div className="space-y-4">
      {/* Season Selector Dropdown */}
      <div className="relative inline-block">
        <button
          onClick={() => setDropdownOpen((v) => !v)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#161D2F] border border-white/10 text-white font-semibold text-sm hover:border-white/30 transition-all min-w-[150px] justify-between"
        >
          <span>Season {selectedSeason}</span>
          <ChevronDown size={16} className={cn("transition-transform", dropdownOpen && "rotate-180")} />
        </button>

        {dropdownOpen && (
          <div className="absolute top-full left-0 mt-1 z-30 bg-[#1E293B] border border-white/10 rounded-xl shadow-2xl overflow-hidden min-w-[150px] max-h-60 overflow-y-auto">
            {seasonsList.map((s) => (
              <button
                key={s}
                onClick={() => {
                  setSelectedSeason(s);
                  setDropdownOpen(false);
                }}
                className={cn(
                  "w-full text-left px-4 py-2 text-sm transition-colors block",
                  s === selectedSeason
                    ? "bg-[#E50914] text-white font-bold"
                    : "text-white/80 hover:bg-white/10"
                )}
              >
                Season {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Episodes List */}
      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-16 rounded-xl bg-white/5 skeleton-shimmer" />
          ))}
        </div>
      ) : seasonData?.Episodes && seasonData.Episodes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {seasonData.Episodes.map((ep) => (
            <button
              key={ep.imdbID || ep.Episode}
              onClick={() => router.push(`/watch/tv/${imdbID}?season=${selectedSeason}&episode=${ep.Episode}`)}
              className="flex items-center justify-between p-3.5 rounded-xl bg-[#161D2F] border border-white/5 hover:border-white/20 hover:bg-[#1E293B] text-left transition-all group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/50 group-hover:bg-[#E50914] group-hover:text-white transition-colors flex-shrink-0">
                  <Play size={14} className="fill-current ml-0.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-white text-sm font-semibold truncate group-hover:text-[#E50914] transition-colors">
                    {ep.Episode}. {ep.Title}
                  </p>
                  <p className="text-white/40 text-xs">{ep.Released || "Episode"}</p>
                </div>
              </div>
              {ep.imdbRating && ep.imdbRating !== "N/A" && (
                <span className="text-xs text-[#F59E0B] font-bold px-2 py-0.5 rounded bg-[#F59E0B]/10 ml-2 flex-shrink-0">
                  ★ {ep.imdbRating}
                </span>
              )}
            </button>
          ))}
        </div>
      ) : (
        <p className="text-white/40 text-sm">No episodes found for this season.</p>
      )}
    </div>
  );
}
