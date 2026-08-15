"use client";
import { useState } from "react";
import Image from "next/image";
import { X, ExternalLink, ShieldCheck } from "lucide-react";
import { playerAdsConfig } from "../config/playerAdsConfig";

interface PauseAdOverlayProps {
  isVisible: boolean;
  onResume: () => void;
}

export function PauseAdOverlay({ isVisible, onResume }: PauseAdOverlayProps) {
  const [closed, setClosed] = useState(false);
  const adConfig = playerAdsConfig.pauseOverlay;

  if (!isVisible || closed || !adConfig.enabled) {
    return null;
  }

  const handleCtaClick = () => {
    window.open(adConfig.redirectUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px] transition-all animate-fadeIn">
      {/* Centered Modal Card */}
      <div className="relative w-full max-w-md bg-[#161D2F] border border-white/15 rounded-2xl p-5 shadow-2xl overflow-hidden text-left">
        {/* Close Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setClosed(true);
            onResume();
          }}
          className="absolute top-3 right-3 p-1.5 rounded-full bg-black/50 text-white/70 hover:text-white hover:bg-black/80 transition-colors z-20"
          title="Close Ad"
        >
          <X size={16} />
        </button>

        {/* Badge */}
        <div className="flex items-center gap-1.5 mb-3">
          <span className="bg-[#E50914] text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
            {adConfig.badgeText}
          </span>
          <span className="text-white/40 text-xs flex items-center gap-1">
            <ShieldCheck size={12} className="text-emerald-400" />
            Verified Sponsor
          </span>
        </div>

        {/* Ad Image / Preview */}
        <div
          onClick={handleCtaClick}
          className="relative aspect-video w-full rounded-xl overflow-hidden bg-black/40 mb-3.5 cursor-pointer group"
        >
          <Image
            src={adConfig.imageUrl}
            alt={adConfig.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
            <span className="text-xs text-white/90 font-medium flex items-center gap-1 group-hover:underline">
              Learn More <ExternalLink size={12} />
            </span>
          </div>
        </div>

        {/* Headline & Subtitle */}
        <h4 className="text-white font-bold text-base mb-1">{adConfig.title}</h4>
        <p className="text-white/60 text-xs leading-relaxed mb-4">{adConfig.subtitle}</p>

        {/* CTA Actions */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleCtaClick}
            className="flex-1 py-2.5 px-4 rounded-xl bg-[#E50914] hover:bg-[#c0060f] text-white text-xs font-bold transition-all text-center shadow-lg shadow-[#E50914]/25"
          >
            {adConfig.ctaText}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onResume();
            }}
            className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
          >
            Resume
          </button>
        </div>
      </div>
    </div>
  );
}
