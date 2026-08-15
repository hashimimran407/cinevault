"use client";
import { useState, useEffect } from "react";
import { Download, X, Film, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Check if dismissed in this session
    const dismissed = sessionStorage.getItem("cinevault_pwa_dismissed");
    if (dismissed) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPrompt(true);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setShowPrompt(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    sessionStorage.setItem("cinevault_pwa_dismissed", "true");
  };

  return (
    <AnimatePresence>
      {showPrompt && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-sm z-50 bg-[#161D2F] border border-white/15 rounded-2xl p-4 shadow-2xl backdrop-blur-xl"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E50914] flex items-center justify-center text-white shadow-lg shadow-[#E50914]/40 flex-shrink-0">
              <Film size={20} />
            </div>

            <div className="flex-1 min-w-0 pr-4">
              <div className="flex items-center gap-1.5 mb-0.5">
                <h4 className="text-white font-bold text-sm">Install CineVault</h4>
                <Sparkles size={13} className="text-amber-400" />
              </div>
              <p className="text-white/50 text-xs leading-relaxed">
                Add to your Home Screen for full-screen streaming & instant access.
              </p>

              <div className="flex items-center gap-2 mt-3">
                <button
                  onClick={handleInstall}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#E50914] hover:bg-[#c0060f] text-white text-xs font-bold transition-all shadow-md active:scale-95"
                >
                  <Download size={13} />
                  <span>Install App</span>
                </button>
                <button
                  onClick={handleDismiss}
                  className="px-3 py-1.5 rounded-xl text-white/50 hover:text-white text-xs font-medium transition-colors"
                >
                  Maybe Later
                </button>
              </div>
            </div>

            <button
              onClick={handleDismiss}
              className="text-white/40 hover:text-white p-1 rounded-lg transition-colors absolute top-3 right-3"
            >
              <X size={15} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
