export type EmbedServer = "vidlink" | "embedsu" | "multiembed" | "twoembed" | "autoembed";

export interface ServerConfig {
  id: EmbedServer;
  label: string;
  movieUrl: (id: string | number) => string;
  tvUrl: (id: string | number, season: number, episode: number) => string;
}
