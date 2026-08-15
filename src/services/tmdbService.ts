import {
  TMDBMovie,
  TMDBCredits,
  TMDBVideo,
  TMDBSeason,
  PaginatedResponse,
  MediaType,
} from "@/types/tmdb";

const TMDB_BASE = "https://api.themoviedb.org/3";
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY || "fb45953dd5ad8136ae4b192a94c84a40";

// High-performance In-Memory Cache (TTL: 5 mins)
const apiCache = new Map<string, { data: any; expiry: number }>();
const CACHE_TTL_MS = 5 * 60 * 1000;

async function tmdbFetch<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const cacheKey = `${path}:${JSON.stringify(params)}`;
  const cached = apiCache.get(cacheKey);
  if (cached && Date.now() < cached.expiry) {
    return cached.data as T;
  }

  // Client-side execution routes through secure Next.js API proxy
  if (typeof window !== "undefined") {
    const url = new URL("/api/tmdb", window.location.origin);
    url.searchParams.set("path", path);
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
    const res = await fetch(url.toString());
    if (!res.ok) throw new Error(`TMDB client error: ${res.status}`);
    const data = await res.json();
    apiCache.set(cacheKey, { data, expiry: Date.now() + CACHE_TTL_MS });
    return data;
  }

  // Server-side (Node.js) execution with custom DNS resolution
  try {
    const https = await import("https");
    const dns = await import("dns");

    try {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    } catch {
      // Ignored
    }

    const agent = new https.Agent({
      keepAlive: true,
      lookup: (hostname, options, callback) => {
        const cb = typeof options === "function" ? options : callback;
        const isAll = typeof options === "object" && (options as any)?.all;

        dns.resolve4(hostname, (err, addresses) => {
          if (err || !addresses || !addresses.length) {
            return dns.lookup(hostname, options as any, callback as any);
          }
          if (isAll) {
            cb(null, addresses.map((a) => ({ address: a, family: 4 })) as any);
          } else {
            cb(null, addresses[0] as any, 4 as any);
          }
        });
      },
    });

    const url = new URL(`${TMDB_BASE}${path}`);
    url.searchParams.set("api_key", API_KEY);
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

    return new Promise((resolve, reject) => {
      const req = https.get(
        url.toString(),
        {
          agent,
          headers: {
            Accept: "application/json",
            "User-Agent": "CineVault/1.0",
          },
        },
        (res) => {
          let rawData = "";
          res.on("data", (chunk) => (rawData += chunk));
          res.on("end", () => {
            if (res.statusCode && res.statusCode >= 400) {
              return reject(new Error(`TMDB error ${res.statusCode}: ${rawData}`));
            }
            try {
              const parsed = JSON.parse(rawData);
              apiCache.set(cacheKey, { data: parsed, expiry: Date.now() + CACHE_TTL_MS });
              resolve(parsed);
            } catch (e: any) {
              reject(new Error(`Failed to parse TMDB JSON: ${e.message}`));
            }
          });
        }
      );

      req.on("error", reject);
      req.setTimeout(8000, () => {
        req.destroy();
        reject(new Error("TMDB request timeout"));
      });
    });
  } catch {
    const url = new URL(`${TMDB_BASE}${path}`);
    url.searchParams.set("api_key", API_KEY);
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

    const res = await fetch(url.toString(), {
      next: { revalidate: 3600 },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error(`TMDB error: ${res.status}`);
    const data = await res.json();
    apiCache.set(cacheKey, { data, expiry: Date.now() + CACHE_TTL_MS });
    return data;
  }
}

export const tmdb = {
  trending: (type: "movie" | "tv" | "all" = "movie", timeWindow: "day" | "week" = "week") =>
    tmdbFetch<PaginatedResponse<TMDBMovie>>(`/trending/${type}/${timeWindow}`),

  popular: (type: MediaType = "movie", page = 1) =>
    tmdbFetch<PaginatedResponse<TMDBMovie>>(`/${type}/popular`, { page: String(page) }),

  topRated: (type: MediaType = "movie", page = 1) =>
    tmdbFetch<PaginatedResponse<TMDBMovie>>(`/${type}/top_rated`, { page: String(page) }),

  nowPlayingMovies: (page = 1) =>
    tmdbFetch<PaginatedResponse<TMDBMovie>>("/movie/now_playing", { page: String(page) }),

  onTheAirTV: (page = 1) =>
    tmdbFetch<PaginatedResponse<TMDBMovie>>("/tv/on_the_air", { page: String(page) }),

  byGenre: (type: MediaType, genreId: number, page = 1) =>
    tmdbFetch<PaginatedResponse<TMDBMovie>>(`/discover/${type}`, {
      with_genres: String(genreId),
      page: String(page),
      sort_by: "popularity.desc",
    }),

  search: (query: string, page = 1) =>
    tmdbFetch<PaginatedResponse<TMDBMovie>>("/search/multi", {
      query,
      page: String(page),
      include_adult: "false",
    }),

  searchMulti: (query: string, page = 1) =>
    tmdbFetch<PaginatedResponse<TMDBMovie>>("/search/multi", {
      query,
      page: String(page),
      include_adult: "false",
    }),

  searchByType: (type: MediaType, query: string, page = 1) =>
    tmdbFetch<PaginatedResponse<TMDBMovie>>(`/search/${type}`, {
      query,
      page: String(page),
      include_adult: "false",
    }),

  details: (type: MediaType, id: number) =>
    tmdbFetch<TMDBMovie>(`/${type}/${id}`),

  credits: (type: MediaType, id: number) =>
    tmdbFetch<TMDBCredits>(`/${type}/${id}/credits`),

  videos: (type: MediaType, id: number) =>
    tmdbFetch<{ id: number; results: TMDBVideo[] }>(`/${type}/${id}/videos`),

  recommendations: (type: MediaType, id: number, page = 1) =>
    tmdbFetch<PaginatedResponse<TMDBMovie>>(`/${type}/${id}/recommendations`, {
      page: String(page),
    }),

  season: (tvId: number, seasonNumber: number) =>
    tmdbFetch<TMDBSeason>(`/tv/${tvId}/season/${seasonNumber}`),

  seasonDetails: (tvId: number, seasonNumber: number) =>
    tmdbFetch<TMDBSeason>(`/tv/${tvId}/season/${seasonNumber}`),

  genres: (type: MediaType) =>
    tmdbFetch<{ genres: { id: number; name: string }[] }>(`/genre/${type}/list`),

  discover: (type: MediaType, params: Record<string, string>) =>
    tmdbFetch<PaginatedResponse<TMDBMovie>>(`/discover/${type}`, params),

  findByImdb: (imdbId: string) =>
    tmdbFetch<{
      movie_results: TMDBMovie[];
      tv_results: TMDBMovie[];
    }>(`/find/${imdbId}`, { external_source: "imdb_id" }),

  resolveId: async (id: string | number, type: MediaType): Promise<number | null> => {
    if (typeof id === "number" || /^\d+$/.test(String(id))) {
      return Number(id);
    }
    try {
      const data = await tmdb.findByImdb(String(id));
      if (type === "movie" && data.movie_results?.length) {
        return data.movie_results[0].id;
      }
      if (type === "tv" && data.tv_results?.length) {
        return data.tv_results[0].id;
      }
      return data.movie_results?.[0]?.id || data.tv_results?.[0]?.id || null;
    } catch {
      return null;
    }
  },

  getYouTubeTrailerKey: async (type: MediaType, id: number): Promise<string | null> => {
    try {
      const { results } = await tmdb.videos(type, id);
      const trailer =
        results.find((v) => v.site === "YouTube" && v.type === "Trailer" && v.official) ||
        results.find((v) => v.site === "YouTube" && v.type === "Trailer") ||
        results.find((v) => v.site === "YouTube");
      return trailer?.key ?? null;
    } catch {
      return null;
    }
  },
};
