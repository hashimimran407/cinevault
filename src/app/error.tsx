"use client";
import { useEffect } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global Error Boundary:", error);
  }, [error]);

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-5 p-8 rounded-3xl bg-[#161D2F] border border-white/10 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-[#E50914]/20 text-[#E50914] flex items-center justify-center mx-auto shadow-lg shadow-[#E50914]/30">
          <AlertTriangle size={32} />
        </div>

        <div>
          <h2 className="text-white font-black text-2xl">Something Went Wrong</h2>
          <p className="text-white/50 text-sm mt-1.5 leading-relaxed">
            We couldn't load the stream or content. Please try again.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <Button onClick={() => reset()} className="flex items-center gap-2">
            <RefreshCw size={15} />
            <span>Try Again</span>
          </Button>

          <Link href="/">
            <Button variant="ghost" className="flex items-center gap-2 border border-white/15 bg-white/5">
              <Home size={15} />
              <span>Back Home</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
