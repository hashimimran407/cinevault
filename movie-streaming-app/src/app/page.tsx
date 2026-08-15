import { tmdb, TMDBMovie } from "@/lib/tmdb";
import { HeroBanner } from "@/components/movie/HeroBanner";
import { MovieSlider } from "@/components/movie/MovieSlider";
import { ContinueWatchingRow } from "@/components/movie/ContinueWatchingRow";
import { AlertCircle } from "lucide-react";

export const revalidate = 3600;

const GENRE_ROWS = [
  { id: 28, label: "🔥 Action" },
  { id: 878, label: "🚀 Sci-Fi" },
  { id: 27, label: "👻 Horror" },
  { id: 16, label: "🎌 Anime" },
  { id: 10749, label: "💕 Romance" },
  { id: 35, label: "😂 Comedy" },
];

const empty = { results: [], total_pages: 0, total_results: 0, page: 1 };

async function safeFetch<T>(promise: Promise<T>, fallback: T): Promise<T> {
  try {
    return await promise;
  } catch {
    return fallback;
  }
}

export default async function HomePage() {
  const apiKey =
    process.env.NEXT_PUBLIC_TMDB_API_KEY ||
    process.env.TMDB_API_KEY ||
    "fb45953dd5ad8136ae4b192a94c84a40";
  const missingKey = !apiKey || apiKey === "your_tmdb_api_key_here";

  if (missingKey) {
    return (
      <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center px-4">
        <div className="max-w-md text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mx-auto">
            <AlertCircle size={30} className="text-yellow-400" />
          </div>
          <h1 className="text-2xl font-black text-white">TMDB API Key Required</h1>
          <p className="text-white/50 text-sm leading-relaxed">
            Please add your TMDB API key to{" "}
            <code className="bg-white/10 px-1.5 py-0.5 rounded text-white/80">.env.local</code>:
          </p>
          <div className="bg-[#161D2F] border border-white/10 rounded-xl p-4 text-left space-y-2">
            <p className="text-white/40 text-xs uppercase tracking-wide font-semibold">Steps</p>
            <ol className="text-white/60 text-sm space-y-2 list-decimal list-inside">
              <li>Get your free key at <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noopener noreferrer" className="text-[#E50914] hover:underline">themoviedb.org/settings/api</a></li>
              <li>Add to <code className="text-white/80">.env.local</code>:
                <br />
                <code className="text-green-400 text-xs">NEXT_PUBLIC_TMDB_API_KEY=your_key</code>
              </li>
              <li>Save & refresh page</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  const [trending, topRatedMovies, topRatedTV, popularMovies, latestTV, ...genreResults] =
    await Promise.all([
      safeFetch(tmdb.trending("all", "week"), empty),
      safeFetch(tmdb.topRated("movie"), empty),
      safeFetch(tmdb.topRated("tv"), empty),
      safeFetch(tmdb.popular("movie"), empty),
      safeFetch(tmdb.popular("tv"), empty),
      ...GENRE_ROWS.map((g) => safeFetch(tmdb.byGenre("movie", g.id), empty)),
    ]);

  return (
    <div className="space-y-10 pb-16">
      {/* Hero Banner */}
      <HeroBanner items={trending.results.slice(0, 5)} />

      {/* Continue Watching */}
      <ContinueWatchingRow />

      {/* Trending */}
      <MovieSlider
        title="🔥 Trending Now"
        items={trending.results}
        viewAllHref="/explore"
      />

      {/* Top Rated Movies */}
      <MovieSlider
        title="⭐ Top Rated Movies"
        items={topRatedMovies.results}
        mediaType="movie"
        viewAllHref="/explore?sort=vote_average.desc&type=movie"
      />

      {/* Popular Movies */}
      <MovieSlider
        title="🎬 Popular Movies"
        items={popularMovies.results}
        mediaType="movie"
        viewAllHref="/explore?type=movie"
      />

      {/* Top Rated TV */}
      <MovieSlider
        title="📺 Top Rated Series"
        items={topRatedTV.results}
        mediaType="tv"
        viewAllHref="/explore?sort=vote_average.desc&type=tv"
      />

      {/* Genre Rows */}
      {GENRE_ROWS.map((genre, i) => (
        <MovieSlider
          key={genre.id}
          title={genre.label}
          items={genreResults[i]?.results ?? []}
          mediaType="movie"
          viewAllHref={`/explore?genre=${genre.id}`}
        />
      ))}

      {/* Latest TV Series */}
      <MovieSlider
        title="🆕 Latest TV Series"
        items={latestTV.results}
        mediaType="tv"
        viewAllHref="/explore?type=tv"
      />
    </div>
  );
}
