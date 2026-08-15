"use client";
import { useState } from "react";
import { X, Send, Film, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function RequestMovieModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [type, setType] = useState<"movie" | "tv">("movie");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/request-movie", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, year, type, email }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccessMsg(data.message || "Request submitted successfully!");
        setTimeout(() => {
          setIsOpen(false);
          setSuccessMsg("");
          setTitle("");
          setYear("");
          setEmail("");
        }, 3000);
      }
    } catch {
      // Error
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-[#E50914] transition-all"
      >
        <Sparkles size={13} className="text-[#E50914]" />
        <span>Request Movie</span>
      </button>

      {/* Modal Dialog */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-[#161D2F] border border-white/15 rounded-3xl p-6 shadow-2xl overflow-hidden text-left"
            >
              {/* Close button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-white/40 hover:text-white p-1 rounded-xl"
              >
                <X size={18} />
              </button>

              {/* Header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-2xl bg-[#E50914]/20 flex items-center justify-center text-[#E50914]">
                  <Film size={20} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Request a Movie / Show</h3>
                  <p className="text-white/40 text-xs">Can't find a title? We'll add it in 24 hours!</p>
                </div>
              </div>

              {successMsg ? (
                <div className="py-8 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="text-white font-bold text-base">Request Submitted!</h4>
                  <p className="text-white/60 text-xs max-w-xs">{successMsg}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Type Switcher */}
                  <div className="flex gap-2 p-1 bg-black/30 rounded-xl border border-white/5">
                    <button
                      type="button"
                      onClick={() => setType("movie")}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        type === "movie"
                          ? "bg-[#E50914] text-white shadow"
                          : "text-white/50 hover:text-white"
                      }`}
                    >
                      Movie
                    </button>
                    <button
                      type="button"
                      onClick={() => setType("tv")}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        type === "tv"
                          ? "bg-[#E50914] text-white shadow"
                          : "text-white/50 hover:text-white"
                      }`}
                    >
                      TV Series / Anime
                    </button>
                  </div>

                  {/* Title */}
                  <div>
                    <label className="block text-white/70 text-xs font-medium mb-1">Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Deadpool & Wolverine, Arcane..."
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0F19] border border-white/10 text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#E50914]"
                    />
                  </div>

                  {/* Year */}
                  <div>
                    <label className="block text-white/70 text-xs font-medium mb-1">Release Year (optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. 2024"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0F19] border border-white/10 text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#E50914]"
                    />
                  </div>

                  {/* Email / Notification */}
                  <div>
                    <label className="block text-white/70 text-xs font-medium mb-1">Your Email (to get notified when added)</label>
                    <input
                      type="email"
                      placeholder="you@email.com (optional)"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0F19] border border-white/10 text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#E50914]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-xl bg-[#E50914] hover:bg-[#c0060f] text-white text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#E50914]/30"
                  >
                    {loading ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Submit Request</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
