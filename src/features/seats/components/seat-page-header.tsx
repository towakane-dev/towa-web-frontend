"use client";

import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";

interface SeatPageHeaderProps {
  theaterName: string;
  startTime: string;
}

export function SeatPageHeader({
  theaterName,
  startTime,
}: SeatPageHeaderProps) {
  const router = useRouter();
  const showtime = new Date(startTime);
  const formattedDate = new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
  }).format(showtime);
  const formattedTime = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  }).format(showtime);

  return (
    <header className="sticky top-0 w-full z-40 pt-safe bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-gray-100/50">
      <div className="h-16 px-gutter flex items-center gap-space-xs min-w-0">
        <button
          type="button"
          aria-label="Kembali"
          onClick={() => router.back()}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-on-surface rounded-full hover:bg-surface-container-high transition-colors cursor-pointer"
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={24} strokeWidth={2} />
        </button>
        <h1 className="font-headline-sm text-headline-sm font-bold text-on-surface truncate">
          Seat Selection
        </h1>
      </div>
      <div className="h-11 px-gutter pb-1 flex items-center justify-between gap-3">
        <h2 className="truncate font-label-lg text-label-lg font-bold uppercase text-on-surface">
          {theaterName}
        </h2>
        <div className="flex shrink-0 items-center gap-2 font-label-md text-label-md font-bold text-on-surface">
          <span>{formattedDate}</span>
          <span className="text-on-surface-variant">|</span>
          <span>{formattedTime}</span>
        </div>
      </div>
    </header>
  );
}

export default SeatPageHeader;
