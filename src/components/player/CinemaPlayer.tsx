"use client";
import { useState, useRef, useEffect } from "react";
import { EMBED_SERVERS, EmbedServer, getEmbedUrl } from "@/lib/embedSources";
import { Tv2, RotateCcw, ChevronDown, ChevronLeft, ChevronRight, Sparkles, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface CinemaPlayerProps {
  type: "movie" | "tv";
  id: string | number;
  season?: number;
  episode?: number;
  title?: string;
  poster?: string;
  nextHref?: string;
  prevHref?: string;
  nextLabel?: string;
  prevLabel?: string;
}

export function CinemaPlayer({
  type,
  id,
  season = 1,
  episode = 1,
  title,
  nextHref,
  prevHref,
  nextLabel,
  prevLabel,
}: CinemaPlayerProps) {
  const [server, setServer] = useState<EmbedServer>("vidsrccc");
  const [loading, setLoading] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);

  const embedUrl = getEmbedUrl(server, type, id, season, episode);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [embedUrl]);

  const handleReload = () => {
    setLoading(true);
    if (iframeRef.current) {
      iframeRef.current.src = embedUrl;
    }
    setTimeout(() => setLoading(false), 1000);
  };

  const scrollToMore = () => {
    if (playerContainerRef.current) {
      const bottom = playerContainerRef.current.offsetTop + playerContainerRef.current.offsetHeight + 40;
      window.scrollTo({ top: bottom, behavior: "smooth" });
    } else {
      window.scrollBy({ top: 600, behavior: "smooth" });
    }
  };

  return (
    <div ref={playerContainerRef} className="w-full relative">
      <div className="relative z-20 w-full">
        {/* Server Switcher Toolbar with Reload Stream Button */}
        <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
          {/* Server Switchers */}
          <div className="flex items-center gap-2 flex-wrap">
            {EMBED_SERVERS.map((s) => (
              <button
                key={s.id}
                onClick={() => setServer(s.id)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200",
                  server === s.id
                    ? "bg-[#E50914] border-[#E50914] text-white shadow-lg shadow-[#E50914]/30 scale-105"
                    : "border-white/15 text-white/70 hover:border-white/40 hover:text-white bg-white/5"
                )}
              >
                <Tv2 size={13} />
                <span>{s.label}</span>
                {s.badge && (
                  <span
                    className={cn(
                      "text-[10px] px-1.5 py-0.2 rounded-full font-medium ml-0.5",
                      server === s.id
                        ? "bg-white/20 text-white"
                        : "bg-white/10 text-white/60"
                    )}
                  >
                    {s.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Reload Stream Button */}
          <button
            onClick={handleReload}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/15 text-white/70 hover:text-white hover:border-white/30 bg-white/5 transition-all text-xs font-medium active:scale-95 shadow-md ml-auto"
            title="Reload Stream"
          >
            <RotateCcw size={13} className="text-[#E50914]" />
            <span>Reload Stream</span>
          </button>
        </div>

        {/* Responsive Cinema Player Viewport (16:9) with Stream Navigation Arrows */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl group/player">
          {/* Non-blocking Auto-dismiss Loading Spinner */}
          {loading && (
            <div className="absolute inset-0 bg-[#0B0F19]/80 backdrop-blur-sm pointer-events-none flex flex-col items-center justify-center gap-3 rounded-xl z-10 transition-opacity duration-300">
              <div className="w-12 h-12 rounded-full border-4 border-[#E50914] border-t-transparent animate-spin" />
              <p className="text-white/60 text-xs font-semibold">Connecting ultra-fast stream...</p>
            </div>
          )}

          {/* Previous Media Navigation Arrow */}
          {prevHref && (
            <Link
              href={prevHref}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#E50914] hover:border-[#E50914] transition-all duration-200 opacity-0 group-hover/player:opacity-100 active:scale-90 shadow-2xl"
              title={prevLabel || "Previous"}
            >
              <ChevronLeft size={22} />
            </Link>
          )}

          {/* Next Media Navigation Arrow */}
          {nextHref && (
            <Link
              href={nextHref}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#E50914] hover:border-[#E50914] transition-all duration-200 opacity-0 group-hover/player:opacity-100 active:scale-90 shadow-2xl"
              title={nextLabel || "Next"}
            >
              <ChevronRight size={22} />
            </Link>
          )}

          {/* Clean Full-Feature Stream Player */}
          <iframe
            ref={iframeRef}
            src={embedUrl}
            className="absolute inset-0 w-full h-full border-0"
            allowFullScreen
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture; accelerometer; gyroscope"
            title={title || "CineVault Player"}
            onLoad={() => setLoading(false)}
            style={{ background: "#0B0F19" }}
          />
        </div>

        {/* Server Troubleshooting helper bar */}
        <div className="mt-3 flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white/60">
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-[#E50914] shrink-0" />
            <span>
              Stream not playing? Click <strong>Server 2, Server 3, Server 4, or Server 5</strong> above to switch immediately.
            </span>
          </div>
          <button
            onClick={() => {
              const curIdx = EMBED_SERVERS.findIndex((s) => s.id === server);
              const nextIdx = (curIdx + 1) % EMBED_SERVERS.length;
              setServer(EMBED_SERVERS[nextIdx].id);
            }}
            className="shrink-0 px-2.5 py-1 rounded-lg bg-[#E50914]/20 hover:bg-[#E50914] text-white hover:text-white border border-[#E50914]/40 text-[11px] font-medium transition-all"
          >
            Next Server →
          </button>
        </div>

        {/* Scroll Down to Related / Episodes Arrow Helper */}
        <div className="flex justify-center mt-3">
          <button
            onClick={scrollToMore}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white/50 hover:text-white transition-all text-xs font-medium active:scale-95 group"
          >
            <span>Scroll for More Movies & Shows</span>
            <ChevronDown size={14} className="group-hover:translate-y-0.5 transition-transform text-[#E50914]" />
          </button>
        </div>
      </div>
    </div>
  );
}

