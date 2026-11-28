import { formatRupiah } from "@/lib/format";
import { XMarkIcon } from "@heroicons/react/24/outline";

interface SeatSelectionSummaryProps {
  selectedCount: number;
  selectedSeats: string[];
  onContinue: () => void;
  isSubmitting: boolean;
  price: number;
  onRemove: (seatLabel: string) => void;
}

export function SeatSelectionSummary({
  selectedCount,
  selectedSeats,
  onContinue,
  isSubmitting,
  price,
  onRemove,
}: SeatSelectionSummaryProps) {
  const total = selectedCount * price;

  return (
    <aside className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 border-t border-outline-variant/70 bg-surface px-gutter pb-safe">
      <div className="border-b border-outline-variant/60 py-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="min-w-0">
            <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
              Total price
            </p>
            <p className="mt-1 truncate font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary">
              {formatRupiah(total)}
            </p>
          </div>

          <div className="min-w-0 border-l border-outline-variant/60 pl-4">
            <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
              Seats
            </p>
            <div className="mt-1.5 flex min-w-0 flex-wrap gap-1.5 max-h-20 overflow-y-auto">
              {selectedSeats.length === 0 ? (
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Pilih kursi
                </span>
              ) : (
                selectedSeats.map((seat) => (
                  <button
                    key={seat}
                    type="button"
                    onClick={() => onRemove(seat)}
                    aria-label={`Hapus kursi ${seat}`}
                    className="flex h-7 min-w-8 shrink-0 items-center justify-center rounded-lg border border-on-surface bg-on-surface px-1.5 font-label-md text-label-md font-bold text-on-primary cursor-pointer transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                  >
                    {seat}
                    <XMarkIcon className="ml-0.5 h-3 w-3" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="py-3">
        <button
          type="button"
          disabled={selectedCount === 0 || isSubmitting}
          onClick={onContinue}
          className="flex h-12 w-full items-center justify-center rounded-xl bg-primary font-label-lg text-label-lg font-bold text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:bg-surface-container-highest disabled:text-on-surface-variant/60"
        >
          {isSubmitting ? "Membuat order..." : "Continue"}
        </button>
      </div>
    </aside>
  );
}
