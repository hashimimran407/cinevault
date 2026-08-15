"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { TMDBMovie } from "@/lib/tmdb";
import { getTitle, getReleaseDate } from "@/lib/utils";

export interface WatchlistItem {
  id: number;
  mediaType: "movie" | "tv";
  title: string;
  posterPath: string | null;
  releaseDate: string;
  voteAverage: number;
  addedAt: number;
}

interface WatchlistStore {
  items: WatchlistItem[];
  add: (item: TMDBMovie, mediaType?: "movie" | "tv") => void;
  remove: (id: number, mediaType?: "movie" | "tv") => void;
  toggle: (item: TMDBMovie, mediaType?: "movie" | "tv") => void;
  isInList: (id: number, mediaType?: "movie" | "tv") => boolean;
  clear: () => void;
}

export const useWatchlist = create<WatchlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      add: (item, mediaType) => {
        const type = mediaType || item.media_type || (item.title ? "movie" : "tv");
        if (get().isInList(item.id, type)) return;
        set((state) => ({
          items: [
            {
              id: item.id,
              mediaType: type,
              title: getTitle(item),
              posterPath: item.poster_path ?? null,
              releaseDate: getReleaseDate(item),
              voteAverage: item.vote_average || 0,
              addedAt: Date.now(),
            },
            ...state.items,
          ],
        }));
      },
      remove: (id, mediaType) =>
        set((state) => ({
          items: mediaType
            ? state.items.filter((i) => !(i.id === id && i.mediaType === mediaType))
            : state.items.filter((i) => i.id !== id),
        })),
      toggle: (item, mediaType) => {
        const type = mediaType || item.media_type || (item.title ? "movie" : "tv");
        const store = get();
        store.isInList(item.id, type)
          ? store.remove(item.id, type)
          : store.add(item, type);
      },
      isInList: (id, mediaType) =>
        mediaType
          ? get().items.some((i) => i.id === id && i.mediaType === mediaType)
          : get().items.some((i) => i.id === id),
      clear: () => set({ items: [] }),
    }),
    { name: "cinevault-tmdb-watchlist" }
  )
);
