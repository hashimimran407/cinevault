import { ServerConfig, EmbedServer } from "@/types/embed";

export const EMBED_SERVERS: ServerConfig[] = [
  {
    id: "vidsrccc",
    label: "Server 1 (VidSrc HD)",
    badge: "Fast & 4K",
    movieUrl: (id) => `https://vidsrc.cc/v2/embed/movie/${id}`,
    tvUrl: (id, s, e) => `https://vidsrc.cc/v2/embed/tv/${id}/${s}/${e}`,
  },
  {
    id: "autoembed",
    label: "Server 2 (AutoEmbed)",
    badge: "Multi-Audio",
    movieUrl: (id) => `https://player.autoembed.cc/embed/movie/${id}`,
    tvUrl: (id, s, e) => `https://player.autoembed.cc/embed/tv/${id}/${s}/${e}`,
  },
  {
    id: "vidsrcxyz",
    label: "Server 3 (VidSrc VIP)",
    badge: "Ultra Fast",
    movieUrl: (id) => `https://vidsrc.xyz/embed/movie/${id}`,
    tvUrl: (id, s, e) => `https://vidsrc.xyz/embed/tv/${id}/${s}/${e}`,
  },
  {
    id: "videasy",
    label: "Server 4 (Videasy Pro)",
    badge: "1080p",
    movieUrl: (id) => `https://player.videasy.net/movie/${id}`,
    tvUrl: (id, s, e) => `https://player.videasy.net/tv/${id}/${s}/${e}`,
  },
  {
    id: "vidlink",
    label: "Server 5 (VidLink)",
    badge: "HD",
    movieUrl: (id) => `https://vidlink.pro/movie/${id}`,
    tvUrl: (id, s, e) => `https://vidlink.pro/tv/${id}/${s}/${e}`,
  },
  {
    id: "multiembed",
    label: "Server 6 (SuperEmbed)",
    badge: "All Streams",
    movieUrl: (id) => `https://multiembed.mov/?video_id=${id}&tmdb=1`,
    tvUrl: (id, s, e) => `https://multiembed.mov/?video_id=${id}&tmdb=1&s=${s}&e=${e}`,
  },
  {
    id: "embedsu",
    label: "Server 7 (EmbedSu)",
    badge: "Subtitles",
    movieUrl: (id) => `https://embed.su/embed/movie/${id}`,
    tvUrl: (id, s, e) => `https://embed.su/embed/tv/${id}/${s}/${e}`,
  },
  {
    id: "smashy",
    label: "Server 8 (SmashyStream)",
    badge: "Backup",
    movieUrl: (id) => `https://player.smashy.stream/movie/${id}`,
    tvUrl: (id, s, e) => `https://player.smashy.stream/tv/${id}?s=${s}&e=${e}`,
  },
  {
    id: "twoembed",
    label: "Server 9 (2Embed)",
    badge: "Backup",
    movieUrl: (id) => `https://www.2embed.cc/embed/${id}`,
    tvUrl: (id, s, e) => `https://www.2embed.cc/embedtv/${id}&s=${s}&e=${e}`,
  },
];

export function getEmbedUrl(
  server: EmbedServer,
  type: "movie" | "tv",
  id: string | number,
  season = 1,
  episode = 1
): string {
  const cfg = EMBED_SERVERS.find((s) => s.id === server) ?? EMBED_SERVERS[0];
  return type === "movie" ? cfg.movieUrl(id) : cfg.tvUrl(id, season, episode);
}

