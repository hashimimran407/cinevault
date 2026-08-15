export type EmbedServer =
  | "vidsrccc"
  | "autoembed"
  | "vidsrcxyz"
  | "vidlink"
  | "multiembed"
  | "embedsu"
  | "smashy"
  | "videasy"
  | "twoembed";

export interface ServerConfig {
  id: EmbedServer;
  label: string;
  badge?: string;
  movieUrl: (id: string | number) => string;
  tvUrl: (id: string | number, season: number, episode: number) => string;
}

