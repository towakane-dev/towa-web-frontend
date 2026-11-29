"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError } from "@/lib/api";
import type { Seat, SeatMap } from "../types";
import { orderService } from "../../orders/services/order-service";
import { SeatGrid } from "./seat-grid";
import { SeatLegend } from "./seat-legend";
import { SeatSelectionSummary } from "./seat-selection-summary";

interface SeatSelectionProps {
  seatMap: SeatMap;
  price: number;
}

export function SeatSelection({ seatMap, price }: SeatSelectionProps) {
  const router = useRouter();
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedSeats = useMemo(
    () =>
      seatMap.seats
        .filter((seat) => selectedSeatIds.includes(seat.id))
        .map((seat) => `${seat.row}${seat.number}`),
    [seatMap.seats, selectedSeatIds],
  );

  const toggleSeat = (seat: Seat) => {
    if (seat.isTaken) return;

    setSelectedSeatIds((current) =>
      current.includes(seat.id)
        ? current.filter((id) => id !== seat.id)
        : [...current, seat.id],
    );
  };

  async function handleContinue() {
    if (selectedSeatIds.length === 0 || isSubmitting) return;

    try {
      setError(null);
      setIsSubmitting(true);
      const order = await orderService.create(
        seatMap.showtimeId,
        selectedSeatIds,
      );
      if (!order?.id) {
        throw new Error("Order berhasil dibuat tetapi ID order tidak tersedia.");
      }

      const orderPath = `/orders/${encodeURIComponent(order.id)}/checkout`;
      router.replace(orderPath);
      router.refresh();
    } catch (cause) {
      if (cause instanceof ApiError && cause.status === 401) {
        const returnPath = `/movies/${seatMap.movie.id}/showtimes/${seatMap.showtimeId}`;
        router.push(`/sign-in?next=${encodeURIComponent(returnPath)}`);
        return;
      }

      setError(
        cause instanceof ApiError
          ? cause.message
          : "Order gagal dibuat. Silakan coba lagi.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-7rem)] flex-col bg-surface">
      <main className="mx-auto w-full max-w-md flex-1 px-0 pb-48">

        <div className="px-gutter py-5">
          <SeatLegend selectedCount={selectedSeatIds.length} />
        </div>

        <SeatGrid
          seats={seatMap.seats}
          selectedSeatIds={selectedSeatIds}
          onToggle={toggleSeat}
        />

        {error && (
          <p className="px-gutter pt-3 text-center font-body-sm text-body-sm text-error">
            {error}
          </p>
        )}

        <SeatSelectionSummary
          selectedCount={selectedSeatIds.length}
          selectedSeats={selectedSeats}
          price={price}
          onContinue={handleContinue}
          isSubmitting={isSubmitting}
          onRemove={(seatLabel) => {
            const seat = seatMap.seats.find(
              (candidate) => `${candidate.row}${candidate.number}` === seatLabel,
            );
            if (seat) toggleSeat(seat);
          }}
        />
      </main>
    </div>
  );
}
