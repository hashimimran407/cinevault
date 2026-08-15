export const SITE_CONFIG = {
  name: "CineVault",
  titleTemplate: "%s | CineVault - Watch Movies & TV Shows Free in HD",
  defaultTitle: "CineVault - Watch Full Movies & TV Series Online Free in HD",
  description:
    "Stream over 100,000+ full HD movies and TV shows online for free. No signup, fast buffering, multi-server streaming with English subtitles.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://cinevault.tv",
  ogImage: "https://cinevault.tv/og-image.jpg",
  twitterHandle: "@cinevault",
};

export const GENRE_MAP: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};
