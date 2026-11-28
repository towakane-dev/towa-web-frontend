"use client";

import type { Seat } from "../types";

interface SeatGridProps {
  seats: Seat[];
  selectedSeatIds: string[];
  onToggle: (seat: Seat) => void;
}

export function SeatGrid({
  seats,
  selectedSeatIds,
  onToggle,
}: SeatGridProps) {
  const rows = [...new Set(seats.map((seat) => seat.row))];

  return (
    <section className="px-2">
      <div className="mx-auto w-full max-w-lg rounded-3xl border border-outline-variant/60 bg-surface-container-lowest px-3 pb-6 pt-5">
        <div className="mb-8 px-8">
          <div className="relative h-9">
            <div className="absolute inset-x-5 top-1 h-5 rounded-[50%] border-t-4 border-primary bg-primary/10" />
          </div>
          <p className="text-center font-label-sm text-label-sm font-bold uppercase tracking-[0.18em] text-on-surface-variant">
            Layar
          </p>
        </div>

        <div className="space-y-4">
          {rows.map((row) => {
            const rowSeats = seats.filter((seat) => seat.row === row);
            const leftSeats = rowSeats.slice(0, Math.ceil(rowSeats.length / 2));
            const rightSeats = rowSeats.slice(Math.ceil(rowSeats.length / 2));
            const getSeatClassName = (seat: Seat, isSelected: boolean) => {
              if (isSelected) {
                return "border-primary bg-primary text-on-primary";
              }

              if (seat.isTaken) {
                return "cursor-not-allowed border-outline-variant bg-surface-container-highest text-on-surface-variant/45";
              }

              return "border-outline bg-white text-on-surface hover:border-primary hover:text-primary";
            };

            return (
              <div key={row} className="flex items-center gap-2">
                <div className="flex flex-1 justify-center gap-1">
                  {leftSeats.map((seat) => {
                    const isSelected = selectedSeatIds.includes(seat.id);
                    return (
                      <button
                        key={seat.id}
                        type="button"
                        disabled={seat.isTaken}
                        aria-label={`Kursi ${seat.row}${seat.number}`}
                        aria-pressed={isSelected}
                        onClick={() => onToggle(seat)}
                        className={`flex min-w-0 flex-1 max-w-8 aspect-square items-center justify-center rounded-md border text-[9px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${getSeatClassName(seat, isSelected)}`}
                      >
                        {seat.row}
                        {seat.number}
                      </button>
                    );
                  })}
                </div>

                <div className="w-3 self-stretch shrink-0 border-x border-dashed border-outline-variant/70" />

                <div className="flex flex-1 justify-center gap-1">
                  {rightSeats.map((seat) => {
                    const isSelected = selectedSeatIds.includes(seat.id);
                    return (
                      <button
                        key={seat.id}
                        type="button"
                        disabled={seat.isTaken}
                        aria-label={`Kursi ${seat.row}${seat.number}`}
                        aria-pressed={isSelected}
                        onClick={() => onToggle(seat)}
                        className={`flex min-w-0 flex-1 max-w-8 aspect-square items-center justify-center rounded-md border text-[9px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${getSeatClassName(seat, isSelected)}`}
                      >
                        {seat.row}
                        {seat.number}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default SeatGrid;
