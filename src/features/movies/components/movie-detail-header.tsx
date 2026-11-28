"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, Share01Icon } from "@hugeicons/core-free-icons";

interface MovieDetailHeaderProps {
  title: string;
}

export function MovieDetailHeader({ title }: MovieDetailHeaderProps) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Detail Film ${title}`,
          text: `Nonton ${title} di towa Cinema!`,
          url,
        });
      } catch {
        // User cancelled share
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <header className="sticky top-0 w-full z-40 pt-safe bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-gray-100/50">
      <div className="h-16 px-gutter flex items-center justify-between">
        <div className="flex items-center gap-space-xs min-w-0">
          <button
            type="button"
            aria-label="Kembali"
            onClick={() => router.back()}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-on-surface rounded-full hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} size={24} strokeWidth={2} />
          </button>
          <h1 className="font-headline-sm text-headline-sm font-bold text-on-surface truncate max-w-[200px]">
            Movie Details
          </h1>
        </div>

        <div className="flex items-center gap-1 relative">
          <button
            type="button"
            aria-label="Bagikan"
            onClick={handleShare}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-on-surface rounded-full hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <HugeiconsIcon icon={Share01Icon} size={22} strokeWidth={1.8} />
          </button>

          {copied && (
            <div className="absolute right-0 top-full mt-1 px-2.5 py-1 bg-gray-900 text-white text-[11px] font-medium rounded-md shadow-md whitespace-nowrap animate-in fade-in duration-150">
              Link disalin!
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default MovieDetailHeader;
