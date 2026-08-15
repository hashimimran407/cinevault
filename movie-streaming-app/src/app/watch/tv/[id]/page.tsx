import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { tmdb } from "@/lib/tmdb";
import { getTitle } from "@/lib/utils";
import { CinemaPlayer } from "@/components/player/CinemaPlayer";
import { TVEpisodePickerTMDB } from "@/components/player/TVEpisodePickerTMDB";

interface Props {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ season?: string; episode?: string }>;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { id } = await params;
  const { season = "1", episode = "1" } = await searchParams;
  try {
    const tvId = await tmdb.resolveId(id, "tv");
    if (!tvId) return { title: "Watch TV Show" };
    const show = await tmdb.details("tv", tvId);
    return { title: `Watch ${getTitle(show)} S${season}E${episode}` };
  } catch {
    return { title: "Watch TV Show" };
  }
}

export default async function WatchTVPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { season: seasonParam = "1", episode: episodeParam = "1" } = await searchParams;
  const tvId = await tmdb.resolveId(id, "tv");
  if (!tvId) notFound();

  const season = parseInt(seasonParam) || 1;
  const episode = parseInt(episodeParam) || 1;

  const show = await tmdb.details("tv", tvId).catch(() => null);
  if (!show) notFound();

  const title = getTitle(show);
  const seasons: any[] = (show as any).seasons?.filter((s: any) => s.season_number > 0) ?? [];

  return (
    <div className="min-h-screen bg-[#0B0F19]">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 pb-16">
        <Link
          href={`/tv/${tvId}`}
          className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-sm mb-4 transition-colors group"
        >
          <ChevronLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          Back to {title}
        </Link>

        <h1 className="text-xl md:text-2xl font-bold text-white mb-1">{title}</h1>
        <p className="text-white/40 text-sm mb-4">
          Season {season} · Episode {episode}
        </p>

        <CinemaPlayer
          type="tv"
          id={tvId}
          season={season}
          episode={episode}
          title={`${title} — Season ${season}, Ep ${episode}`}
          poster={show.poster_path || undefined}
          nextHref={`/watch/tv/${tvId}?season=${season}&episode=${episode + 1}`}
          nextLabel={`Next: Episode ${episode + 1}`}
          prevHref={episode > 1 ? `/watch/tv/${tvId}?season=${season}&episode=${episode - 1}` : undefined}
          prevLabel={episode > 1 ? `Previous: Episode ${episode - 1}` : undefined}
        />

        <div className="mt-10">
          <h2 className="text-white font-bold text-xl mb-4">Switch Episode</h2>
          <TVEpisodePickerTMDB tvId={tvId} seasons={seasons} />
        </div>
      </div>
    </div>
  );
}
