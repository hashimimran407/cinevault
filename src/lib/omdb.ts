const OMDB_BASE = "https://www.omdbapi.com";
const API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY || "";

// ─── Types ──────────────────────────────────────────────────────────────────

export interface OMDBMovie {
  imdbID: string;
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards?: string;
  Poster: string; // URL or "N/A"
  Ratings: { Source: string; Value: string }[];
  imdbRating: string;
  imdbVotes: string;
  Type: "movie" | "series" | "episode";
  totalSeasons?: string;
  Response: "True" | "False";
  Error?: string;
}

export interface OMDBSearchItem {
  Title: string;
  Year: string;
  imdbID: string;
  Type: "movie" | "series" | "episode";
  Poster: string;
}

export interface OMDBSearchResult {
  Search: OMDBSearchItem[];
  totalResults: string;
  Response: "True" | "False";
  Error?: string;
}

export interface OMDBEpisode {
  Title: string;
  Released: string;
  Episode: string;
  imdbRating: string;
  imdbID: string;
}

export interface OMDBSeason {
  Title: string;
  Season: string;
  totalSeasons: string;
  Episodes: OMDBEpisode[];
  Response: "True" | "False";
}

// ─── Fetcher ─────────────────────────────────────────────────────────────────

async function omdbFetch<T>(params: Record<string, string>): Promise<T> {
  if (!API_KEY || API_KEY === "your_omdb_api_key_here") {
    throw new Error(
      "OMDB API key is not set. Add NEXT_PUBLIC_OMDB_API_KEY to .env.local and restart the server."
    );
  }
  const url = new URL(OMDB_BASE);
  url.searchParams.set("apikey", API_KEY);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`OMDB fetch error: ${res.status}`);
  return res.json();
}

// ─── API methods ─────────────────────────────────────────────────────────────

export const omdb = {
  /** Get full movie/series details by IMDB ID */
  byId: (imdbId: string) =>
    omdbFetch<OMDBMovie>({ i: imdbId, plot: "full" }),

  /** Get full details by title */
  byTitle: (title: string, type?: "movie" | "series") =>
    omdbFetch<OMDBMovie>({ t: title, ...(type ? { type } : {}), plot: "full" }),

  /** Search movies/series */
  search: (query: string, type?: "movie" | "series", page = "1") =>
    omdbFetch<OMDBSearchResult>({
      s: query,
      ...(type ? { type } : {}),
      page,
    }),

  /** Fetch multiple by IMDB IDs (parallel) */
  batchById: async (ids: string[]): Promise<OMDBMovie[]> => {
    const results = await Promise.allSettled(
      ids.map((id) => omdb.byId(id))
    );
    return results
      .filter((r): r is PromiseFulfilledResult<OMDBMovie> => r.status === "fulfilled")
      .map((r) => r.value)
      .filter((m) => m.Response === "True");
  },

  /** Get TV season details */
  season: (imdbId: string, season: number) =>
    omdbFetch<OMDBSeason>({ i: imdbId, Season: String(season) }),

  /** Safe fetch — returns null instead of throwing */
  safe: async <T>(promise: Promise<T>): Promise<T | null> => {
    try {
      return await promise;
    } catch {
      return null;
    }
  },
};
