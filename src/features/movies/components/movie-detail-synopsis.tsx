"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon, ArrowUp01Icon } from "@hugeicons/core-free-icons";

interface MovieDetailSynopsisProps {
  description: string;
  viewerMilestone?: string;
}

export function MovieDetailSynopsis({
  description,
  viewerMilestone = "Tembus 1.2M Penonton",
}: MovieDetailSynopsisProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLong = description && description.length > 180;

  return (
    <section className="mt-7 px-gutter">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
          Sinopsis
        </h2>
        {viewerMilestone && (
          <span className="font-label-sm text-label-sm text-tertiary bg-on-tertiary-container px-2 py-0.5 rounded-full font-semibold">
            {viewerMilestone}
          </span>
        )}
      </div>

      <div className="rounded-xl bg-surface-container-low p-3.5">
        <p
          className={`font-body-md text-body-md text-on-surface-variant leading-relaxed transition-all duration-300 ${
            !isExpanded && isLong ? "line-clamp-3" : ""
          }`}
        >
          {description || "Belum ada sinopsis untuk film ini."}
        </p>

        {isLong && (
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-2 text-primary font-label-md text-label-md font-semibold flex items-center gap-1 active:opacity-80 cursor-pointer"
          >
            <span>{isExpanded ? "Lebih Sedikit" : "Baca Selengkapnya"}</span>
            <HugeiconsIcon
              icon={isExpanded ? ArrowUp01Icon : ArrowDown01Icon}
              size={16}
              strokeWidth={2}
            />
          </button>
        )}
      </div>
    </section>
  );
}

export default MovieDetailSynopsis;
