export function posterUrl(
  path: string | null | undefined,
  size: "w185" | "w342" | "w500" | "w780" | "original" = "w500"
): string {
  if (!path || path === "N/A") return "/placeholder-poster.jpg";
  if (path.startsWith("http")) return path;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `/api/image-proxy?path=/t/p/${size}${cleanPath}`;
}

export function backdropUrl(
  path: string | null | undefined,
  size: "w780" | "w1280" | "original" = "w1280"
): string {
  if (!path || path === "N/A") return "/placeholder-backdrop.jpg";
  if (path.startsWith("http")) return path;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `/api/image-proxy?path=/t/p/${size}${cleanPath}`;
}

export function profileUrl(
  path: string | null | undefined,
  size: "w185" | "h632" = "w185"
): string {
  if (!path || path === "N/A") return "/placeholder-avatar.jpg";
  if (path.startsWith("http")) return path;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `/api/image-proxy?path=/t/p/${size}${cleanPath}`;
}

export function formatRuntime(minutes: number | string | null | undefined): string {
  if (!minutes) return "";
  const num = typeof minutes === "string" ? parseInt(minutes) : minutes;
  if (isNaN(num) || num <= 0) return "";
  const h = Math.floor(num / 60);
  const m = num % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "TBA";
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export function formatYear(dateStr: string | null | undefined): string {
  if (!dateStr) return "";
  try {
    return new Date(dateStr).getFullYear().toString();
  } catch {
    return dateStr.slice(0, 4);
  }
}

export function ratingColor(rating: number): string {
  if (rating >= 7.5) return "#10B981";
  if (rating >= 5.5) return "#F59E0B";
  return "#EF4444";
}

export function getTitle(item: { title?: string; name?: string; Title?: string }): string {
  return item.title || item.name || item.Title || "Untitled";
}

export function getReleaseDate(item: { release_date?: string; first_air_date?: string; Year?: string }): string {
  return item.release_date || item.first_air_date || item.Year || "";
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}
