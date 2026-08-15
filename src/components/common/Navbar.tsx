"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Search, Bookmark, Menu, X, Film, Compass, Home } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn, posterUrl, getTitle, getReleaseDate, formatYear } from "@/lib/utils";
import { useWatchlist } from "@/hooks/useWatchlist";
import { useDebounce } from "@/hooks/useDebounce";
import { tmdb, TMDBMovie } from "@/lib/tmdb";
import Image from "next/image";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/explore", label: "Explore", icon: Compass },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<TMDBMovie[]>([]);
  const debouncedQuery = useDebounce(query, 400);
  const { items } = useWatchlist();
  const pathname = usePathname();
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setSearchOpen(false);
    setMobileOpen(false);
    setQuery("");
    setSuggestions([]);
  }, [pathname]);

  useEffect(() => {
    if (debouncedQuery.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    tmdb.search(debouncedQuery.trim())
      .then((res) => {
        if (res?.results) {
          setSuggestions(res.results.filter((m: TMDBMovie) => m.poster_path).slice(0, 6));
        } else {
          setSuggestions([]);
        }
      })
      .catch(() => setSuggestions([]));
  }, [debouncedQuery]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
        setQuery("");
        setSuggestions([]);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/explore?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#0B0F19]/95 backdrop-blur-md border-b border-white/5 shadow-xl"
          : "bg-gradient-to-b from-black/80 to-transparent"
      )}
    >
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 h-16 flex items-center gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-[#E50914] flex items-center justify-center shadow-lg shadow-[#E50914]/30">
            <Film size={16} className="text-white" />
          </div>
          <span className="text-white font-black text-xl tracking-tight">
            Cine<span className="text-[#E50914]">Vault</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                pathname === href
                  ? "text-white bg-white/10"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="flex-1" />

        {/* Search */}
        <div ref={searchRef} className="relative">
          <AnimatePresence>
            {searchOpen ? (
              <motion.form
                onSubmit={handleSearch}
                initial={{ width: 40, opacity: 0 }}
                animate={{ width: 260, opacity: 1 }}
                exit={{ width: 40, opacity: 0 }}
                className="flex items-center"
              >
                <div className="relative w-full">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    autoFocus
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search movies, series..."
                    className="w-full bg-[#1E293B] border border-white/20 rounded-xl pl-9 pr-10 py-2 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E50914]/60"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery("");
                      setSuggestions([]);
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* Suggestions */}
                <AnimatePresence>
                  {suggestions.length > 0 && (
                    <motion.div
                      className="absolute top-full right-0 mt-2 w-full bg-[#1E293B] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                    >
                      {suggestions.map((item) => {
                        const mType = item.media_type || (item.title ? "movie" : "tv");
                        const title = getTitle(item);
                        const year = formatYear(getReleaseDate(item));
                        return (
                          <Link
                            key={item.id}
                            href={`/${mType}/${item.id}`}
                            className="flex items-center gap-3 px-3 py-2.5 hover:bg-white/10 transition-colors group"
                          >
                            <div className="w-9 h-12 rounded-md overflow-hidden bg-[#0B0F19] flex-shrink-0 relative">
                              <Image
                                src={posterUrl(item.poster_path, "w185")}
                                alt={title}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-white text-sm font-medium truncate group-hover:text-[#E50914] transition-colors">
                                {title}
                              </p>
                              <p className="text-white/40 text-xs capitalize">
                                {year} · {mType}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                      <Link
                        href={`/explore?q=${encodeURIComponent(query)}`}
                        className="flex items-center justify-center py-2.5 text-[#E50914] text-xs font-semibold hover:bg-white/5 transition-colors border-t border-white/5"
                      >
                        See all results for "{query}"
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all"
              >
                <Search size={20} />
              </button>
            )}
          </AnimatePresence>
        </div>

        {/* Watchlist Icon */}
        <Link
          href="/watchlist"
          className="relative p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all"
        >
          <Bookmark size={20} />
          {items.length > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#E50914] text-white text-[10px] font-bold flex items-center justify-center">
              {items.length > 9 ? "9+" : items.length}
            </span>
          )}
        </Link>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden bg-[#0B0F19]/98 border-b border-white/10 px-4 pb-4"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {NAV_LINKS.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 py-3 text-white/70 hover:text-white border-b border-white/5 last:border-0 transition-colors"
              >
                <Icon size={18} />
                <span className="font-medium">{label}</span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
