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

/**
 * Converts a movie title and ID into a SEO-friendly slug
 * e.g. "Avatar: The Way of Water", 76600 -> "avatar-the-way-of-water-76600"
 */
export function slugify(title: string, id: number | string): string {
  const cleanTitle = (title || "watch")
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${cleanTitle}-${id}`;
}

/**
 * Extracts the numeric TMDB ID or string ID from a slug
 * e.g. "avatar-the-way-of-water-76600" -> "76600"
 */
export function parseSlug(slug: string): string {
  const parts = slug.split("-");
  return parts[parts.length - 1] || slug;
}

/**
 * Generates rich SEO metadata for movies & series
 */
export function generateMediaMetadata({
  title,
  year,
  overview,
  image,
  genres = [],
  type = "movie",
}: {
  title: string;
  year?: string;
  overview?: string;
  image?: string | null;
  genres?: string[];
  type?: "movie" | "tv";
}) {
  const mediaLabel = type === "movie" ? "Movie" : "TV Series";
  const genreList = genres.slice(0, 3).join(", ");
  const pageTitle = `Watch ${title} ${year ? `(${year})` : ""} Full ${mediaLabel} Online Free in HD`;
  const metaDescription = `Stream ${title} ${year ? `(${year})` : ""} in full 1080p HD. Watch ${
    genreList ? `${genreList} ` : ""
  }${mediaLabel.toLowerCase()} online for free with subtitles on CineVault.`;

  return {
    title: pageTitle,
    description: overview || metaDescription,
    openGraph: {
      title: pageTitle,
      description: overview || metaDescription,
      images: image ? [{ url: image, width: 1280, height: 720, alt: title }] : [],
      type: "video.movie",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: overview || metaDescription,
      images: image ? [image] : [],
    },
  };
}
