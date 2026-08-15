import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { tmdb } from "@/lib/tmdb";
import {
  backdropUrl,
  posterUrl,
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
import { TVEpisodePickerTMDB } from "@/components/player/TVEpisodePickerTMDB";
import { Play, Calendar, Star, Tv } from "lucide-react";

export const revalidate = 3600;

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const tvId = await tmdb.resolveId(id, "tv");
    if (!tvId) return { title: "TV Show Not Found" };
    const show = await tmdb.details("tv", tvId);
    const title = getTitle(show);
    const year = formatYear(getReleaseDate(show));
    const genres = show.genres?.map((g) => g.name) || [];

    return generateMediaMetadata({
      title,
      year,
      overview: show.overview,
      image: show.backdrop_path ? backdropUrl(show.backdrop_path) : null,
      genres,
      type: "tv",
    });
  } catch {
    return { title: "TV Show Not Found" };
  }
}

export default async function TVDetailPage({ params }: Props) {
  const { id } = await params;
  const tvId = await tmdb.resolveId(id, "tv");
  if (!tvId) notFound();

  const [show, creditsData, recommendData, trailerKey] = await Promise.all([
    tmdb.details("tv", tvId).catch(() => null),
    tmdb.credits("tv", tvId).catch(() => ({ cast: [], crew: [] })),
    tmdb.recommendations("tv", tvId).catch(() => ({ results: [] })),
    tmdb.getYouTubeTrailerKey("tv", tvId).catch(() => null),
  ]);

  if (!show) notFound();

  const title = getTitle(show);
  const year = formatYear(getReleaseDate(show));
  const rating = show.vote_average ? show.vote_average.toFixed(1) : "";
  const seasons = (show as any).seasons ?? [];

  return (
    <div className="min-h-screen bg-[#0B0F19]">
      {/* JSON-LD Rich Snippets */}
      <MovieSchema movie={show} type="tv" />

      {/* Backdrop */}
      <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
        {show.backdrop_path && (
          <Image
            src={backdropUrl(show.backdrop_path, "original")}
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

      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-40 relative z-10 pb-16">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="hidden md:block w-56 flex-shrink-0">
            <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 relative aspect-[2/3]">
              <Image
                src={posterUrl(show.poster_path, "w500")}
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
              {show.tagline && (
                <p className="text-white/40 italic text-base mt-1">{show.tagline}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              {year && (
                <div className="flex items-center gap-1.5 text-white/60">
                  <Calendar size={14} />
                  <span>{formatDate(getReleaseDate(show))}</span>
                </div>
              )}
              {show.number_of_seasons && (
                <div className="flex items-center gap-1.5 text-white/60">
                  <Tv size={14} />
                  <span>{show.number_of_seasons} Season{show.number_of_seasons > 1 ? "s" : ""}</span>
                </div>
              )}
              {rating && parseFloat(rating) > 0 && (
                <div className="flex items-center gap-1.5 font-bold" style={{ color: ratingColor(parseFloat(rating)) }}>
                  <Star size={14} className="fill-current" />
                  <span>{rating}</span>
                  <span className="text-white/30 font-normal text-xs">({show.vote_count?.toLocaleString()} votes)</span>
                </div>
              )}
            </div>

            {show.genres && (
              <div className="flex flex-wrap gap-2">
                {show.genres.map((g) => (
                  <Link key={g.id} href={`/explore?genre=${g.id}&type=tv`}>
                    <Badge variant="genre" className="cursor-pointer hover:bg-white/20 transition-colors">
                      {g.name}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}

            {show.overview && (
              <p className="text-white/70 leading-relaxed max-w-2xl">{show.overview}</p>
            )}

            <div className="flex flex-wrap gap-3 pt-1">
              <Link href={`/watch/tv/${tvId}?season=1&episode=1`}>
                <Button size="lg">
                  <Play size={18} className="fill-white" />
                  Watch S1 E1
                </Button>
              </Link>
              {trailerKey && <TrailerButton trailerKey={trailerKey} />}
              <WatchlistButton item={show} mediaType="tv" />
            </div>
          </div>
        </div>

        {/* 1-Click Social Share Bar */}
        <SocialShareBar title={title} />

        {/* Season & Episode Picker */}
        {seasons.length > 0 && (
          <div className="mt-8">
            <h2 className="text-white font-bold text-xl mb-4">Episodes</h2>
            <TVEpisodePickerTMDB tvId={tvId} seasons={seasons} />
          </div>
        )}

        {/* Cast */}
        <div className="mt-10">
          <CastList cast={creditsData.cast} />
        </div>

        {/* Recommended */}
        {recommendData.results.length > 0 && (
          <div className="mt-12">
            <MovieSlider
              title="More Like This"
              items={recommendData.results}
              mediaType="tv"
            />
          </div>
        )}
      </div>
    </div>
  );
}
