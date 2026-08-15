import { MetadataRoute } from "next";
import { tmdb } from "@/lib/tmdb";
import { SITE_CONFIG } from "@/lib/seo";

export const revalidate = 86400; // Daily revalidation

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.siteUrl;

  // Static core routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/explore`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/explore?type=movie`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/explore?type=tv`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/watchlist`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    },
  ];

  // Dynamically fetch trending movies & TV shows for indexed sitemap
  try {
    const [trendingMovies, popularTV] = await Promise.all([
      tmdb.trending("movie", "week").catch(() => ({ results: [] })),
      tmdb.popular("tv").catch(() => ({ results: [] })),
    ]);

    const movieRoutes: MetadataRoute.Sitemap = trendingMovies.results.map((m) => ({
      url: `${baseUrl}/movie/${m.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    const tvRoutes: MetadataRoute.Sitemap = popularTV.results.map((t) => ({
      url: `${baseUrl}/tv/${t.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    return [...staticRoutes, ...movieRoutes, ...tvRoutes];
  } catch {
    return staticRoutes;
  }
}
