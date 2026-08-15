export interface PlayerAdsConfig {
  preRoll: {
    enabled: boolean;
    videoSrc: string;
    redirectUrl: string;
    skipDelaySeconds: number;
    totalDuration: number;
    title: string;
  };
  pauseOverlay: {
    enabled: boolean;
    imageUrl: string;
    redirectUrl: string;
    title: string;
    subtitle: string;
    ctaText: string;
    badgeText: string;
  };
  watermark: {
    enabled: boolean;
    text: string;
    position: "top-right" | "top-left" | "bottom-right" | "bottom-left";
    opacity: number;
  };
  banners: {
    topBannerEnabled: boolean;
    bottomBannerEnabled: boolean;
  };
}

// All ads disabled as requested
export const playerAdsConfig: PlayerAdsConfig = {
  preRoll: {
    enabled: false,
    videoSrc: "",
    redirectUrl: "",
    skipDelaySeconds: 0,
    totalDuration: 0,
    title: "",
  },
  pauseOverlay: {
    enabled: false,
    imageUrl: "",
    redirectUrl: "",
    badgeText: "",
    title: "",
    subtitle: "",
    ctaText: "",
  },
  watermark: {
    enabled: false,
    text: "",
    position: "top-right",
    opacity: 0,
  },
  banners: {
    topBannerEnabled: false,
    bottomBannerEnabled: false,
  },
};
