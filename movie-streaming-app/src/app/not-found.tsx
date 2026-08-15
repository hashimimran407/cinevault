import Link from "next/link";
import { Film, Home, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-6 p-8 rounded-3xl bg-[#161D2F] border border-white/10 shadow-2xl">
        <div className="w-20 h-20 rounded-3xl bg-[#E50914]/20 text-[#E50914] flex items-center justify-center mx-auto shadow-xl shadow-[#E50914]/30">
          <Film size={40} />
        </div>

        <div>
          <span className="text-[#E50914] text-xs font-bold uppercase tracking-widest">404 Error</span>
          <h1 className="text-3xl font-black text-white mt-1">Page Not Found</h1>
          <p className="text-white/50 text-sm mt-2 leading-relaxed">
            The movie, series, or page you are looking for might have been moved or removed.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <Link href="/">
            <Button className="flex items-center gap-2 shadow-lg shadow-[#E50914]/30">
              <Home size={16} />
              <span>Back Home</span>
            </Button>
          </Link>

          <Link href="/explore">
            <Button variant="ghost" className="flex items-center gap-2 border border-white/15 bg-white/5">
              <Search size={16} />
              <span>Explore Titles</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
