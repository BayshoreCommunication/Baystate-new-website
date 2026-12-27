"use client";

import React, { useState } from "react";
import { Share2, Check } from "lucide-react";

interface SharePostButtonProps {
  title: string;
}

export function SharePostButton({ title }: SharePostButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (!url) return;

    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Fall back to clipboard copy if share sheet was dismissed
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-white bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 px-3 py-1.5 rounded-full transition-colors duration-200"
      aria-label="Share article link"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-terracotta-light" />
          <span>Link Copied</span>
        </>
      ) : (
        <>
          <Share2 className="w-3.5 h-3.5 text-terracotta-light" />
          <span>Share</span>
        </>
      )}
    </button>
  );
}
