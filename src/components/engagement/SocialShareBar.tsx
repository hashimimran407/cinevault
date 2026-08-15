"use client";
import { useState } from "react";
import { Share2, Check, Copy, Send } from "lucide-react";

interface SocialShareBarProps {
  title: string;
  url?: string;
}

export function SocialShareBar({ title, url }: SocialShareBarProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = typeof window !== "undefined" ? url || window.location.href : "https://cinevault.tv";
  const shareText = `Watch "${title}" Full Movie Online in HD for free on CineVault:`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const shareWhatsApp = () => {
    window.open(
      `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
      "_blank"
    );
  };

  const shareTelegram = () => {
    window.open(
      `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
      "_blank"
    );
  };

  const shareTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      "_blank"
    );
  };

  return (
    <div className="p-4 rounded-2xl bg-[#161D2F] border border-white/10 my-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-[#E50914]/20 flex items-center justify-center text-[#E50914]">
          <Share2 size={16} />
        </div>
        <div>
          <p className="text-white text-xs sm:text-sm font-bold">Share with Friends</p>
          <p className="text-white/40 text-[11px]">Help others discover free cinema streaming</p>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {/* WhatsApp */}
        <button
          onClick={shareWhatsApp}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#25D366]/15 border border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366]/25 transition-all text-xs font-semibold"
        >
          <span>WhatsApp</span>
        </button>

        {/* Telegram */}
        <button
          onClick={shareTelegram}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#229ED9]/15 border border-[#229ED9]/30 text-[#229ED9] hover:bg-[#229ED9]/25 transition-all text-xs font-semibold"
        >
          <Send size={12} />
          <span>Telegram</span>
        </button>

        {/* Twitter / X */}
        <button
          onClick={shareTwitter}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-white/80 hover:bg-white/20 hover:text-white transition-all text-xs font-semibold"
        >
          <span>X / Twitter</span>
        </button>

        {/* Copy Link */}
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-all text-xs font-medium"
        >
          {copied ? (
            <>
              <Check size={13} className="text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={13} />
              <span>Copy Link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
