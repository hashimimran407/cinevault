# Full-Stack SEO, PWA, Push Notifications & Retention System Specification

## 1. Project Overview & Objective
This specification details the end-to-end implementation of **Technical SEO**, **Structured Schema Data**, **PWA (Progressive Web App)**, **Web Push Notifications (OneSignal)**, and **User Engagement Tools** (Social Sharing & Movie Request system) for a Next.js (App Router) Movie & TV Streaming platform.

---

## 2. Technical Stack & Dependencies
* **Framework:** Next.js 14/15 (App Router)
* **Metadata & SEO:** Native Next.js Metadata API (`generateMetadata`), `next-sitemap` or native `sitemap.ts` & `robots.ts`
* **PWA Support:** `@ducanh2912/next-pwa` or native `manifest.json` + custom service worker
* **Push Notifications:** `@onesignal/onesignal-vue3` or `react-onesignal` / Native OneSignal Web SDK
* **Icons:** `lucide-react`
* **Styling:** Tailwind CSS

---

## 3. Directory Structure to Generate

```text
src/
├── app/
│   ├── layout.tsx                     # Root Layout with OneSignal & PWA scripts
│   ├── manifest.ts                    # Dynamic Web App Manifest (PWA)
│   ├── sitemap.ts                     # Dynamic Sitemap fetching from TMDB
│   ├── robots.ts                      # Robots.txt configuration
│   ├── movie/[slug]/
│   │   ├── page.tsx                   # Dynamic Movie Page with generateMetadata & JSON-LD
│   │   └── opengraph-image.tsx        # Dynamic OpenGraph image generator (optional)
│   └── api/
│       └── request-movie/route.ts     # API route for handling user movie requests
├── components/
│   ├── seo/
│   │   └── MovieSchema.tsx            # JSON-LD Schema (Movie & VideoObject)
│   ├── pwa/
│   │   └── PwaInstallPrompt.tsx       # "Add to Home Screen" custom banner
│   ├── notifications/
│   │   └── PushNotificationPrompt.tsx# Custom bell trigger for OneSignal
│   ├── engagement/
│   │   ├── RequestMovieModal.tsx      # Interactive modal for movie requests
│   │   └── SocialShareBar.tsx         # 1-Click WhatsApp, Telegram, X share buttons
└── lib/
    ├── seo.ts                         # SEO helper functions (slugify, meta generators)
    └── onesignal.ts                   # OneSignal initialization helper
```

---

## 4. Detailed Feature Specifications

### 4.1 SEO-Friendly URL Slugs & Helper (`src/lib/seo.ts`)
Convert movie titles into high-ranking SEO slugs:
* Format: `/movie/{title-slug}-{tmdbId}` (e.g., `/movie/avatar-the-way-of-water-76600`)
* Function: `slugify(title, id)` and `parseSlug(slug)`

---

### 4.2 Dynamic Metadata & OpenGraph (`src/app/movie/[slug]/page.tsx`)
Implement Next.js `generateMetadata` for dynamic title, description, and preview image:
* **Title Template:** `Watch {title} ({year}) Full Movie Online Free in HD - {siteName}`
* **Meta Description:** `Stream {title} ({year}) online in full 1080p HD. Watch {genre1}, {genre2} movies for free with subtitles on {siteName}.`
* **OpenGraph Tags:**
  * `og:title`, `og:description`, `og:image` (TMDB backdrop/poster), `og:type: video.movie`.
  * `twitter:card: summary_large_image`.

---

### 4.3 Structured Data JSON-LD Schema (`src/components/seo/MovieSchema.tsx`)
Inject Google Rich Snippet JSON-LD for rich search results (Stars, Director, Runtime, Video Thumbnail):
```tsx
export default function MovieSchema({ movie }: { movie: any }) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Movie",
    "name": movie.title,
    "image": `https://image.tmdb.org/t/p/w780${movie.poster_path}`,
    "description": movie.overview,
    "dateCreated": movie.release_date,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": movie.vote_average?.toFixed(1) || "7.5",
      "bestRating": "10",
      "ratingCount": movie.vote_count || "100"
    },
    "genre": movie.genres?.map((g: any) => g.name) || [],
    "potentialAction": {
      "@type": "WatchAction",
      "target": `https://yourdomain.com/movie/${movie.id}`
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
```

---

### 4.4 Dynamic Sitemap (`src/app/sitemap.ts`)
* Fetches top 250 trending and popular movies from TMDB API dynamically.
* Generates sitemap entries with `lastModified`, `changeFrequency: 'daily'`, and `priority: 0.9`.

---

### 4.5 Progressive Web App (PWA) Manifest & Banner
1. **Manifest File (`src/app/manifest.ts`):**
   * Configures `name`, `short_name`, `start_url: '/'`, `display: 'standalone'`, `background_color: '#0B0F19'`, `theme_color: '#E50914'`, and app icons (192x192, 512x512).
2. **PWA Install Prompt (`PwaInstallPrompt.tsx`):**
   * Catches the browser `beforeinstallprompt` event.
   * Shows a sleek cinema-themed bottom banner: *"Install [App Name] on your Home Screen for instant HD streaming 📱"* with `Install Now` button.

---

### 4.6 Web Push Notifications (OneSignal Setup)
* Injects OneSignal SDK in root `layout.tsx`.
* Component `PushNotificationPrompt.tsx`:
  * A floating bell widget or popup: *"Enable notifications to get alerted when new movies & episodes drop!"*
  * Handles user opt-in and subscription persistence.

---

### 4.7 User Engagement & Retention Components
1. **1-Click Social Sharing (`SocialShareBar.tsx`):**
   * Pre-fills custom viral message: *"Watch {Movie Title} in HD for free here: {CurrentURL}"*
   * Direct triggers for:
     * **WhatsApp:** `https://api.whatsapp.com/send?text=...`
     * **Telegram:** `https://t.me/share/url?url=...&text=...`
     * **Twitter/X:** `https://twitter.com/intent/tweet?text=...`
     * **Copy Link:** Copies link with toast confirmation.
2. **Request a Movie Modal (`RequestMovieModal.tsx`):**
   * Form with Movie Title, Release Year, User Email/Telegram Handle (optional).
   * Submits to `/api/request-movie` (saves to Database, Telegram Bot Webhook, or Discord Webhook).

---

## 5. Master Prompt for AI Coding Assistant (Antigravity / Cursor / Claude)

```text
You are an expert full-stack React, Next.js (App Router), and Technical SEO engineer.

Please implement the complete SEO, PWA, Push Notification, and User Retention system for our movie streaming website based on the following instructions:

1. Dynamic SEO & Schema:
   - Create `src/lib/seo.ts` for clean movie URL slug generation (`slugify` and `parseSlug`).
   - In `src/app/movie/[slug]/page.tsx`, implement `generateMetadata` fetching TMDB movie data and generating rich titles, descriptions, and OpenGraph/Twitter card tags.
   - Build `src/components/seo/MovieSchema.tsx` injecting JSON-LD `Movie` & `AggregateRating` schemas for Google Rich Snippets.
   - Build `src/app/sitemap.ts` and `src/app/robots.ts` that dynamically generate search-engine-ready sitemaps by querying TMDB trending endpoints.

2. PWA (Progressive Web App):
   - Implement `src/app/manifest.ts` with dark cinema branding (#0B0F19, #E50914).
   - Build `src/components/pwa/PwaInstallPrompt.tsx` that captures `beforeinstallprompt` to show a mobile "Install App to Home Screen" bar.

3. Push Notifications & Retention:
   - Integrate OneSignal Web SDK in `src/app/layout.tsx`.
   - Build `src/components/notifications/PushNotificationPrompt.tsx` for custom subscription prompts.

4. Viral Sharing & Community Engagement:
   - Build `src/components/engagement/SocialShareBar.tsx` providing 1-click share buttons for WhatsApp, Telegram, X, and native link copying.
   - Build `src/components/engagement/RequestMovieModal.tsx` and its backend route `src/app/api/request-movie/route.ts` to allow users to request movies.

Ensure all components are styled with Tailwind CSS in dark cinema mode, fully responsive, and typed with TypeScript.
```