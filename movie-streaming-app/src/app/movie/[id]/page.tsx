import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { tmdb } from "@/lib/tmdb";
import {
  backdropUrl,
  posterUrl,
  formatRuntime,
  formatDate,
  getTitle,
  getReleaseDate,
  formatYear,
  ratingColor,
} from "@/lib/utils";
import { generateMediaMetadata } from "@/lib/seo";
import { MovieSchema } from "@/components/seo/MovieSchema";
import { SocialShareBar } from "@/components/engagement/SocialShareBar";
import { MovieSlider } from "@/components/movie/MovieSlider";
import { CastList } from "@/components/movie/CastList";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WatchlistButton } from "@/components/movie/WatchlistButton";
import { TrailerButton } from "@/components/movie/TrailerButton";
import { Play, Calendar, Clock, Star } from "lucide-react";

export const revalidate = 3600;

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const movieId = await tmdb.resolveId(id, "movie");
    if (!movieId) return { title: "Movie Not Found" };
    const movie = await tmdb.details("movie", movieId);
    const title = getTitle(movie);
    const year = formatYear(getReleaseDate(movie));
    const genres = movie.genres?.map((g) => g.name) || [];

    return generateMediaMetadata({
      title,
      year,
      overview: movie.overview,
      image: movie.backdrop_path ? backdropUrl(movie.backdrop_path) : null,
      genres,
      type: "movie",
    });
  } catch {
    return { title: "Movie Not Found" };
  }
}

export default async function MovieDetailPage({ params }: Props) {
  const { id } = await params;
  const movieId = await tmdb.resolveId(id, "movie");
  if (!movieId) notFound();

  const [movie, creditsData, recommendData, trailerKey] = await Promise.all([
    tmdb.details("movie", movieId).catch(() => null),
    tmdb.credits("movie", movieId).catch(() => ({ cast: [], crew: [] })),
    tmdb.recommendations("movie", movieId).catch(() => ({ results: [] })),
    tmdb.getYouTubeTrailerKey("movie", movieId).catch(() => null),
  ]);

  if (!movie) notFound();

  const title = getTitle(movie);
  const year = formatYear(getReleaseDate(movie));
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "";

  return (
    <div className="min-h-screen bg-[#0B0F19]">
      {/* Google Rich Snippet JSON-LD */}
      <MovieSchema movie={movie} type="movie" />

      {/* Backdrop */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
        {movie.backdrop_path && (
          <Image
            src={backdropUrl(movie.backdrop_path, "original")}
            alt={title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19] via-[#0B0F19]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-40 relative z-10 pb-16">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="hidden md:block w-56 flex-shrink-0">
            <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 relative aspect-[2/3]">
              <Image
                src={posterUrl(movie.poster_path, "w500")}
                alt={title}
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 space-y-5 pt-2 md:pt-28">
            <div>
              <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">{title}</h1>
              {movie.tagline && (
                <p className="text-white/40 italic text-base mt-1">{movie.tagline}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              {year && (
                <div className="flex items-center gap-1.5 text-white/60">
                  <Calendar size={14} />
                  <span>{formatDate(getReleaseDate(movie))}</span>
                </div>
              )}
              {movie.runtime && (
                <div className="flex items-center gap-1.5 text-white/60">
                  <Clock size={14} />
                  <span>{formatRuntime(movie.runtime)}</span>
                </div>
              )}
              {rating && parseFloat(rating) > 0 && (
                <div className="flex items-center gap-1.5 font-bold" style={{ color: ratingColor(parseFloat(rating)) }}>
                  <Star size={14} className="fill-current" />
                  <span>{rating}</span>
                  <span className="text-white/30 font-normal text-xs">({movie.vote_count?.toLocaleString()} votes)</span>
                </div>
              )}
            </div>

            {movie.genres && (
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((g) => (
                  <Link key={g.id} href={`/explore?genre=${g.id}&type=movie`}>
                    <Badge variant="genre" className="cursor-pointer hover:bg-white/20 transition-colors">
                      {g.name}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}

            {movie.overview && (
              <p className="text-white/70 leading-relaxed max-w-2xl">{movie.overview}</p>
            )}

            <div className="flex flex-wrap gap-3 pt-1">
              <Link href={`/watch/movie/${movieId}`}>
                <Button size="lg">
                  <Play size={18} className="fill-white" />
                  Play Movie
                </Button>
              </Link>
              {trailerKey && <TrailerButton trailerKey={trailerKey} />}
              <WatchlistButton item={movie} mediaType="movie" />
            </div>
          </div>
        </div>

        {/* 1-Click Social Share Bar */}
        <SocialShareBar title={title} />

        {/* Cast */}
        <div className="mt-8">
          <CastList cast={creditsData.cast} />
        </div>

        {/* Recommended */}
        {recommendData.results.length > 0 && (
          <div className="mt-12">
            <MovieSlider
              title="More Like This"
              items={recommendData.results}
              mediaType="movie"
            />
          </div>
        )}
      </div>
    </div>
  );
}
