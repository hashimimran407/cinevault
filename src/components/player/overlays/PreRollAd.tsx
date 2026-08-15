"use client";
import { useState, useEffect, useRef } from "react";
import { ExternalLink, Volume2, VolumeX, ChevronRight, Play } from "lucide-react";
import { playerAdsConfig } from "../config/playerAdsConfig";

interface PreRollAdProps {
  onAdComplete: () => void;
}

export function PreRollAd({ onAdComplete }: PreRollAdProps) {
  const adConfig = playerAdsConfig.preRoll;
  const [countdown, setCountdown] = useState(adConfig.skipDelaySeconds);
  const [canSkip, setCanSkip] = useState(false);
  const [muted, setMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setCanSkip(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const autoFinishTimer = setTimeout(() => {
      onAdComplete();
    }, adConfig.totalDuration * 1000);

    return () => {
      clearInterval(timer);
      clearTimeout(autoFinishTimer);
    };
  }, [adConfig.totalDuration, onAdComplete]);

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAdComplete();
  };

  const handleAdClick = () => {
    window.open(adConfig.redirectUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="absolute inset-0 z-40 bg-black flex items-center justify-center cursor-pointer overflow-hidden select-none"
      onClick={handleAdClick}
    >
      {/* Video Ad or fallback visual poster if stream error */}
      {!videoError ? (
        <video
          ref={videoRef}
          src={adConfig.videoSrc}
          autoPlay
          playsInline
          muted={muted}
          className="w-full h-full object-cover"
          onEnded={onAdComplete}
          onError={() => setVideoError(true)}
        />
      ) : (
        <div className="relative w-full h-full bg-[#161D2F] flex flex-col items-center justify-center p-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#E50914] flex items-center justify-center text-white shadow-2xl mb-4 animate-pulse">
            <Play size={28} className="fill-white ml-1" />
          </div>
          <span className="bg-[#E50914] font-black text-xs px-2.5 py-0.5 rounded-full text-white uppercase tracking-wider mb-2">
            Sponsored
          </span>
          <h3 className="text-white font-black text-xl sm:text-2xl mb-2">{adConfig.title}</h3>
          <p className="text-white/60 text-xs sm:text-sm max-w-md">
            Click anywhere to claim exclusive streaming discounts.
          </p>
        </div>
      )}

      {/* Top Banner Info */}
      <div className="absolute top-3 left-3 flex items-center gap-2 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-white text-xs z-50">
        <span className="bg-[#E50914] font-black text-[10px] px-1.5 py-0.5 rounded text-white uppercase tracking-wider">
          Ad
        </span>
        <span className="font-medium truncate max-w-[200px] sm:max-w-xs">{adConfig.title}</span>
        <ExternalLink size={12} className="text-white/60 ml-1 flex-shrink-0" />
      </div>

      {/* Mute/Unmute toggle if video is active */}
      {!videoError && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setMuted(!muted);
          }}
          className="absolute bottom-4 left-4 z-50 p-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:bg-black/80 transition-all"
          title={muted ? "Unmute Ad" : "Mute Ad"}
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      )}

      {/* Skip Ad Countdown / Button */}
      <div className="absolute bottom-4 right-4 z-50 flex items-center gap-2">
        {canSkip ? (
          <button
            onClick={handleSkip}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#E50914] text-white font-bold text-sm shadow-xl hover:bg-[#c0060f] active:scale-95 transition-all animate-bounce"
          >
            <span>Skip Ad</span>
            <ChevronRight size={16} />
          </button>
        ) : (
          <div className="px-4 py-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/20 text-white/90 text-xs font-semibold flex items-center gap-2">
            <span>Ad will play for</span>
            <span className="w-5 h-5 rounded-full bg-[#E50914] flex items-center justify-center text-white text-xs font-black">
              {countdown}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
