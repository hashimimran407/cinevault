"use client";
import { Plus, Check } from "lucide-react";
import { TMDBMovie } from "@/lib/tmdb";
import { useWatchlist } from "@/hooks/useWatchlist";
import { Button } from "@/components/ui/Button";

interface WatchlistButtonProps {
  item: TMDBMovie;
  mediaType?: "movie" | "tv";
}

export function WatchlistButton({ item, mediaType }: WatchlistButtonProps) {
  const { toggle, isInList } = useWatchlist();
  const type = mediaType || item.media_type || (item.title ? "movie" : "tv");
  const inList = isInList(item.id, type);

  return (
    <Button
      variant={inList ? "primary" : "outline"}
      size="lg"
      onClick={() => toggle(item, type)}
    >
      {inList ? <Check size={18} /> : <Plus size={18} />}
      {inList ? "In Watchlist" : "Add to Watchlist"}
    </Button>
  );
}
