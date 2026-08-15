"use client";
import { useState, useEffect } from "react";
import { Bell, Check, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function PushNotificationPrompt() {
  const [subscribed, setSubscribed] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "granted") {
        setSubscribed(true);
      }
    }
  }, []);

  const handleSubscribe = async () => {
    if (typeof window === "undefined") return;

    try {
      if (window.OneSignal) {
        await window.OneSignal.User.PushSubscription.optIn();
        setSubscribed(true);
        setShowTooltip(false);
      } else if ("Notification" in window) {
        const permission = await Notification.requestPermission();
        if (permission === "granted") {
          setSubscribed(true);
          setShowTooltip(false);
        }
      }
    } catch {
      // User declined
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      {/* Tooltip Card */}
      <AnimatePresence>
        {showTooltip && !subscribed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="absolute bottom-14 left-0 w-64 bg-[#161D2F] border border-white/15 rounded-2xl p-4 shadow-2xl backdrop-blur-md text-left"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-white/40 hover:text-white p-1 rounded-lg"
            >
              <X size={14} />
            </button>

            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#E50914] animate-ping" />
              <h5 className="text-white text-xs font-bold">New Release Alerts</h5>
            </div>
            <p className="text-white/50 text-[11px] leading-relaxed mb-3">
              Get notified instantly when new movies and TV episodes are added in 4K HD!
            </p>
            <button
              onClick={handleSubscribe}
              className="w-full py-1.5 px-3 rounded-xl bg-[#E50914] hover:bg-[#c0060f] text-white text-xs font-bold transition-all text-center shadow-lg shadow-[#E50914]/30"
            >
              Enable Alerts
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bell Trigger */}
      <button
        onClick={() => {
          if (!subscribed) {
            setShowTooltip((v) => !v);
          }
        }}
        className={`w-11 h-11 rounded-full flex items-center justify-center shadow-2xl border transition-all duration-300 ${
          subscribed
            ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-400"
            : "bg-[#161D2F] border-white/20 text-white/80 hover:text-white hover:border-[#E50914] hover:bg-[#1E293B]"
        }`}
        title={subscribed ? "Alerts Enabled" : "Get Movie Alerts"}
      >
        {subscribed ? <Check size={18} /> : <Bell size={18} />}
      </button>
    </div>
  );
}
