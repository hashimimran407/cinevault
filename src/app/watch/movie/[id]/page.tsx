import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { tmdb } from "@/lib/tmdb";
import { getTitle } from "@/lib/utils";
import { CinemaPlayer } from "@/components/player/CinemaPlayer";
import { MovieSlider } from "@/components/movie/MovieSlider";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const movieId = await tmdb.resolveId(id, "movie");
    if (!movieId) return { title: "Watch Movie" };
    const movie = await tmdb.details("movie", movieId);
    return { title: `Watch ${getTitle(movie)}` };
  } catch {
    return { title: "Watch Movie" };
  }
}

export default async function WatchMoviePage({ params }: Props) {
  const { id } = await params;
  const movieId = await tmdb.resolveId(id, "movie");
  if (!movieId) notFound();

  const [movie, relatedData] = await Promise.all([
    tmdb.details("movie", movieId).catch(() => null),
    tmdb.recommendations("movie", movieId).catch(() => ({ results: [] })),
  ]);

  if (!movie) notFound();

  const title = getTitle(movie);

  return (
    <div className="min-h-screen bg-[#0B0F19]">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 pb-16">
        <Link
          href={`/movie/${movieId}`}
          className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-sm mb-4 transition-colors group"
        >
          <ChevronLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          Back to {title}
        </Link>

        <h1 className="text-xl md:text-2xl font-bold text-white mb-4">{title}</h1>

        <CinemaPlayer
          type="movie"
          id={movieId}
          title={title}
          poster={movie.poster_path || undefined}
          nextHref={relatedData.results[0] ? `/watch/movie/${relatedData.results[0].id}` : undefined}
          nextLabel={relatedData.results[0] ? `Next: ${getTitle(relatedData.results[0])}` : undefined}
          prevHref={relatedData.results[1] ? `/watch/movie/${relatedData.results[1].id}` : undefined}
          prevLabel={relatedData.results[1] ? `Previous: ${getTitle(relatedData.results[1])}` : undefined}
        />

        {relatedData.results.length > 0 && (
          <div className="mt-12">
            <MovieSlider
              title="More Like This"
              items={relatedData.results}
              mediaType="movie"
            />
          </div>
        )}
      </div>
    </div>
  );
}
