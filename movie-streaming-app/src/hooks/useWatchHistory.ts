"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface HistoryItem {
  id: number;
  mediaType: "movie" | "tv";
  title: string;
  posterPath: string | null;
  season?: number;
  episode?: number;
  progress: number;
  watchedAt: number;
}

interface WatchHistoryStore {
  history: HistoryItem[];
  upsert: (item: Omit<HistoryItem, "watchedAt">) => void;
  remove: (id: number, mediaType: "movie" | "tv") => void;
  getItem: (id: number, mediaType: "movie" | "tv") => HistoryItem | undefined;
  clear: () => void;
}

export const useWatchHistory = create<WatchHistoryStore>()(
  persist(
    (set, get) => ({
      history: [],
      upsert: (item) =>
        set((state) => {
          const filtered = state.history.filter(
            (h) => !(h.id === item.id && h.mediaType === item.mediaType)
          );
          return { history: [{ ...item, watchedAt: Date.now() }, ...filtered].slice(0, 50) };
        }),
      remove: (id, mediaType) =>
        set((state) => ({
          history: state.history.filter(
            (h) => !(h.id === id && h.mediaType === mediaType)
          ),
        })),
      getItem: (id, mediaType) =>
        get().history.find((h) => h.id === id && h.mediaType === mediaType),
      clear: () => set({ history: [] }),
    }),
    { name: "cinevault-tmdb-history" }
  )
);
