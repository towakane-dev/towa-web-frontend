import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Ticket02Icon } from "@hugeicons/core-free-icons";
import { formatRupiah } from "@/lib/format";

interface MovieDetailBottomBarProps {
  movieId: string;
  price?: number;
  hasSelectedShowtime?: boolean;
  showtimeId?: string;
}

export function MovieDetailBottomBar({
  movieId,
  price = 45000,
  hasSelectedShowtime = false,
  showtimeId,
}: MovieDetailBottomBarProps) {
  return (
    <aside className="fixed bottom-0 inset-x-0 z-40 pb-safe bg-surface/95 backdrop-blur-xl shadow-[0_-4px_16px_rgba(17,24,39,0.06)] border-t border-outline-variant/60">
      <div className="mx-auto w-full max-w-md md:max-w-3xl h-20 px-gutter flex items-center justify-between gap-space-md">
        <div className="flex flex-col">
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {hasSelectedShowtime ? "Harga tiket" : "Mulai dari"}
          </span>
          <span className="font-headline-md text-headline-md font-bold text-primary">
            {formatRupiah(price)}
          </span>
        </div>

        <Link
          href={
            showtimeId
              ? `/movies/${movieId}/showtimes/${showtimeId}`
              : `/movies/${movieId}/showtimes`
          }
          aria-disabled={!showtimeId}
          className={`flex min-h-[48px] max-w-[220px] flex-1 items-center justify-center gap-space-xs rounded-full px-space-lg font-label-lg text-label-lg text-on-primary transition-all ${
            showtimeId
              ? "bg-primary shadow-[0_4px_14px_rgba(238,52,52,0.25)] hover:bg-primary-container active:scale-[0.98]"
              : "cursor-not-allowed bg-outline"
          }`}
        >
          <HugeiconsIcon icon={Ticket02Icon} size={20} strokeWidth={2} />
          <span>Beli Tiket</span>
        </Link>
      </div>
    </aside>
  );
}

export default MovieDetailBottomBar;
