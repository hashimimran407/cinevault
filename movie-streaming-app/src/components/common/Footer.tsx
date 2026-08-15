import Link from "next/link";
import { Film } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0B0F19] border-t border-white/5 mt-20">
      <div className="max-w-screen-2xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#E50914] flex items-center justify-center">
                <Film size={14} className="text-white" />
              </div>
              <span className="text-white font-black text-lg">
                Cine<span className="text-[#E50914]">Vault</span>
              </span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed">
              Your ultimate destination for free movie and TV streaming. Powered by OMDB.
            </p>
          </div>

          {/* Browse */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm">Browse</h4>
            <ul className="space-y-2">
              {[
                { href: "/explore?type=movie", label: "Movies" },
                { href: "/explore?type=tv", label: "TV Shows" },
                { href: "/explore?genre=16", label: "Anime" },
                { href: "/explore?sort=top_rated", label: "Top Rated" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-white/40 text-sm hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm">Account</h4>
            <ul className="space-y-2">
              {[
                { href: "/watchlist", label: "Watchlist" },
                { href: "/explore", label: "Explore" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-white/40 text-sm hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm">Legal</h4>
            <p className="text-white/30 text-xs leading-relaxed">
              CineVault does not host any video content. All streams are provided by third-party embed services.
              Movie data from{" "}
              <a href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer" className="text-[#E50914] hover:underline">
                TMDB
              </a>.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} CineVault. For educational purposes only.
          </p>
          <p className="text-white/25 text-xs">
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </div>
      </div>
    </footer>
  );
}
