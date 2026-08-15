import { ServerConfig, EmbedServer } from "@/types/embed";

export const EMBED_SERVERS: ServerConfig[] = [
  {
    id: "vidlink",
    label: "Server 1 (VidLink HD)",
    movieUrl: (id) => `https://vidlink.pro/movie/${id}`,
    tvUrl: (id, s, e) => `https://vidlink.pro/tv/${id}/${s}/${e}`,
  },
  {
    id: "embedsu",
    label: "Server 2 (EmbedSu)",
    movieUrl: (id) => `https://embed.su/embed/movie/${id}`,
    tvUrl: (id, s, e) => `https://embed.su/embed/tv/${id}/${s}/${e}`,
  },
  {
    id: "multiembed",
    label: "Server 3 (SuperEmbed)",
    movieUrl: (id) => `https://multiembed.mov/?video_id=${id}&tmdb=1`,
    tvUrl: (id, s, e) => `https://multiembed.mov/?video_id=${id}&tmdb=1&s=${s}&e=${e}`,
  },
  {
    id: "twoembed",
    label: "Server 4 (2Embed)",
    movieUrl: (id) => `https://www.2embed.cc/embed/${id}`,
    tvUrl: (id, s, e) => `https://www.2embed.cc/embedtv/${id}&s=${s}&e=${e}`,
  },
  {
    id: "autoembed",
    label: "Server 5 (AutoEmbed)",
    movieUrl: (id) => `https://autoembed.co/movie/tmdb/${id}`,
    tvUrl: (id, s, e) => `https://autoembed.co/tv/tmdb/${id}-${s}-${e}`,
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
