import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CineVault - Watch Movies & TV Shows",
    short_name: "CineVault",
    description: "Stream full HD movies & TV series free with zero ads and fast servers.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0F19",
    theme_color: "#E50914",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
    orientation: "portrait",
    categories: ["entertainment", "movies", "video"],
  };
}
