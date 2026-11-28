import { formatRupiah } from "@/lib/format";
import type { Order } from "../types";

interface OrderDetailsProps {
  order: Order;
}

export function OrderDetails({ order }: OrderDetailsProps) {
  const seatLabels = order.seats
    .map(({ seat }) => `${seat.row}${seat.number}`)
    .join(", ");
  const ticketPrice =
    order.seats.length > 0
      ? order.totalPrice / order.seats.length
      : order.totalPrice;

  return (
    <section className="rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-4">
      <h2 className="font-headline-sm text-headline-sm font-bold">
        Transaction Details
      </h2>
      <div className="mt-4 space-y-3 font-body-sm text-body-sm">
        <div className="flex items-start justify-between gap-4">
          <span className="text-on-surface-variant">Seats</span>
          <span className="text-right font-bold text-on-surface">
            {seatLabels}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-on-surface-variant">Ticket price</span>
          <span className="font-semibold">{formatRupiah(ticketPrice)}</span>
        </div>
        <div className="border-t border-outline-variant/60 pt-3">
          <div className="flex items-center justify-between gap-4">
            <span className="font-label-lg text-label-lg font-bold">Total</span>
            <span className="font-headline-md text-headline-md font-bold text-primary">
              {formatRupiah(order.totalPrice)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
