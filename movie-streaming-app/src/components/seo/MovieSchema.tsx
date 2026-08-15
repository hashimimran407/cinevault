import { TMDBMovie } from "@/lib/tmdb";
import { getTitle, getReleaseDate, posterUrl } from "@/lib/utils";

interface MovieSchemaProps {
  movie: TMDBMovie;
  type?: "movie" | "tv";
}

export function MovieSchema({ movie, type = "movie" }: MovieSchemaProps) {
  const title = getTitle(movie);
  const releaseDate = getReleaseDate(movie);
  const schemaType = type === "movie" ? "Movie" : "TVSeries";

  const schemaData = {
    "@context": "https://schema.org",
    "@type": schemaType,
    name: title,
    image: movie.poster_path ? posterUrl(movie.poster_path, "w780") : undefined,
    description: movie.overview,
    datePublished: releaseDate || undefined,
    aggregateRating:
      movie.vote_count && movie.vote_average
        ? {
            "@type": "AggregateRating",
            ratingValue: movie.vote_average.toFixed(1),
            bestRating: "10",
            worstRating: "1",
            ratingCount: movie.vote_count,
          }
        : undefined,
    genre: movie.genres?.map((g) => g.name) || undefined,
    potentialAction: {
      "@type": "WatchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `https://cinevault.tv/watch/${type}/${movie.id}`,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
