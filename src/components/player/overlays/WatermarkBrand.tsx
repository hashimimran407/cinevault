"use client";
import { playerAdsConfig } from "../config/playerAdsConfig";
import { cn } from "@/lib/utils";

export function WatermarkBrand() {
  const config = playerAdsConfig.watermark;

  if (!config.enabled) return null;

  const positionClasses = {
    "top-right": "top-4 right-4",
    "top-left": "top-4 left-4",
    "bottom-right": "bottom-14 right-4",
    "bottom-left": "bottom-14 left-4",
  };

  return (
    <div
      className={cn(
        "absolute z-20 pointer-events-none select-none tracking-widest text-xs font-black px-2.5 py-1 rounded bg-black/40 backdrop-blur-sm border border-white/10 text-white shadow-lg",
        positionClasses[config.position] || positionClasses["top-right"]
      )}
      style={{ opacity: config.opacity }}
    >
      <span className="text-[#E50914] mr-1">●</span>
      {config.text}
    </div>
  );
}
