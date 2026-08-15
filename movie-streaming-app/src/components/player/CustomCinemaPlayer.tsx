"use client";
import { useState } from "react";
import { ArtPlayerCore } from "./ArtPlayerCore";
import { PreRollAd } from "./overlays/PreRollAd";
import { PauseAdOverlay } from "./overlays/PauseAdOverlay";
import { WatermarkBrand } from "./overlays/WatermarkBrand";
import { PlayerBannerSlot } from "./ads/PlayerBannerSlot";
import { playerAdsConfig } from "./config/playerAdsConfig";
import { Monitor, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

interface CustomCinemaPlayerProps {
  streamUrl?: string;
  poster?: string;
  title?: string;
}

// High-speed public open HLS / MP4 test stream if no direct source is provided
const DEFAULT_SAMPLE_STREAM = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export function CustomCinemaPlayer({
  streamUrl = DEFAULT_SAMPLE_STREAM,
  poster,
  title,
}: CustomCinemaPlayerProps) {
  const [adFinished, setAdFinished] = useState(!playerAdsConfig.preRoll.enabled);
  const [isPaused, setIsPaused] = useState(false);
  const [cinemaMode, setCinemaMode] = useState(false);
  const [lightsOff, setLightsOff] = useState(false);

  const handlePlay = () => {
    setIsPaused(false);
  };

  const handlePause = () => {
    // Only show pause overlay if pre-roll is already completed
    if (adFinished) {
      setIsPaused(true);
    }
  };

  const handleResume = () => {
    setIsPaused(false);
  };

  return (
    <div className={cn("w-full relative", cinemaMode && "fixed inset-0 z-50 bg-black flex flex-col p-4")}>
      {/* Lights-off background overlay */}
      {lightsOff && !cinemaMode && (
        <div
          className="fixed inset-0 bg-black/85 z-30 pointer-events-none transition-all"
          style={{ backdropFilter: "blur(2px)" }}
        />
      )}

      {/* Top Banner Slot */}
      {!cinemaMode && <PlayerBannerSlot position="top" />}

      {/* Controls toolbar */}
      <div className="flex items-center justify-between gap-2 mb-2 z-40">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs text-white/70 font-semibold">
            {title || "Ultra HD Cinema Stream"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLightsOff((v) => !v)}
            className={cn(
              "px-3 py-1 rounded-lg border text-xs flex items-center gap-1.5 transition-all",
              lightsOff
                ? "bg-yellow-500/20 border-yellow-500/40 text-yellow-400"
                : "border-white/15 text-white/70 hover:text-white bg-white/5"
            )}
          >
            <Lightbulb size={13} />
            <span>{lightsOff ? "Lights On" : "Lights Off"}</span>
          </button>

          <button
            onClick={() => setCinemaMode((v) => !v)}
            className={cn(
              "px-3 py-1 rounded-lg border text-xs flex items-center gap-1.5 transition-all",
              cinemaMode
                ? "bg-[#E50914]/20 border-[#E50914]/40 text-[#E50914]"
                : "border-white/15 text-white/70 hover:text-white bg-white/5"
            )}
          >
            <Monitor size={13} />
            <span>{cinemaMode ? "Exit Cinema" : "Cinema Mode"}</span>
          </button>
        </div>
      </div>

      {/* Main Video Viewport (16:9) */}
      <div className={cn("relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl z-40", cinemaMode && "flex-1 aspect-auto")}>
        {/* Pre-Roll Video Ad Layer */}
        {!adFinished && (
          <PreRollAd onAdComplete={() => setAdFinished(true)} />
        )}

        {/* Watermark Brand Overlay */}
        <WatermarkBrand />

        {/* ArtPlayer Core Video Stream */}
        <ArtPlayerCore
          url={streamUrl}
          poster={poster}
          onPlay={handlePlay}
          onPause={handlePause}
          className="w-full h-full"
        />

        {/* Pause Banner Modal Overlay */}
        <PauseAdOverlay isVisible={isPaused} onResume={handleResume} />
      </div>

      {/* Bottom Banner Slot */}
      {!cinemaMode && <PlayerBannerSlot position="bottom" />}
    </div>
  );
}
