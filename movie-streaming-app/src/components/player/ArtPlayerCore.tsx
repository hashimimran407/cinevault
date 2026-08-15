"use client";
import { useEffect, useRef } from "react";
import Artplayer from "artplayer";
import Hls from "hls.js";

interface ArtPlayerCoreProps {
  url: string;
  poster?: string;
  onPlay?: () => void;
  onPause?: () => void;
  onEnded?: () => void;
  className?: string;
}

export function ArtPlayerCore({
  url,
  poster,
  onPlay,
  onPause,
  onEnded,
  className,
}: ArtPlayerCoreProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const artInstanceRef = useRef<Artplayer | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Custom HLS loader function for Artplayer
    const playHls = (video: HTMLVideoElement, src: string, art: Artplayer) => {
      if (Hls.isSupported()) {
        if (art.hls) (art.hls as Hls).destroy();
        const hls = new Hls();
        hls.loadSource(src);
        hls.attachMedia(video);
        art.hls = hls;
        art.on("destroy", () => hls.destroy());
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = src;
      } else {
        art.notice.show = "Unsupported video format: HLS is not supported in this browser";
      }
    };

    const isHls = url.includes(".m3u8");

    const art = new Artplayer({
      container: containerRef.current,
      url,
      poster: poster || "",
      volume: 0.8,
      isLive: false,
      muted: false,
      autoplay: false,
      pip: true,
      autoSize: false,
      autoMini: false,
      screenshot: true,
      setting: true,
      loop: false,
      flip: true,
      playbackRate: true,
      aspectRatio: true,
      fullscreen: true,
      fullscreenWeb: true,
      subtitleOffset: true,
      miniProgressBar: true,
      mutex: true,
      backdrop: true,
      playsInline: true,
      autoPlayback: true,
      airplay: true,
      theme: "#E50914",
      lang: "en",
      customType: {
        m3u8: playHls,
        hls: playHls,
      },
    });

    if (isHls) {
      playHls(art.video, url, art);
    }

    art.on("play", () => {
      onPlay?.();
    });

    art.on("pause", () => {
      onPause?.();
    });

    art.on("video:ended", () => {
      onEnded?.();
    });

    artInstanceRef.current = art;

    return () => {
      if (art && art.destroy) {
        art.destroy(false);
      }
    };
  }, [url, poster, onPlay, onPause, onEnded]);

  return <div ref={containerRef} className={className || "w-full h-full"} />;
}
