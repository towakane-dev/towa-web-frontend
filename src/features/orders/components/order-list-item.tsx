import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Calendar03Icon, Location01Icon, Ticket02Icon } from "@hugeicons/core-free-icons";
import { formatRupiah, formatShowtime } from "@/lib/format";
import type { Order } from "../types";

interface OrderListItemProps {
  order: Order;
}

const STATUS_BADGES: Record<
  Order["status"],
  { label: string; className: string }
> = {
  PAID: {
    label: "Lunas",
    className: "bg-on-primary/20 text-on-primary border-on-primary/30",
  },
  PENDING: {
    label: "Menunggu",
    className: "bg-secondary-container text-on-secondary-container border-transparent",
  },
  EXPIRED: {
    label: "Kedaluwarsa",
    className: "bg-on-primary/15 text-on-primary/80 border-on-primary/20",
  },
  CANCELLED: {
    label: "Dibatalkan",
    className: "bg-on-primary/15 text-on-primary/80 border-on-primary/20",
  },
};

export function OrderListItem({ order }: OrderListItemProps) {
  const status = STATUS_BADGES[order.status];
  const seatLabels = order.seats
    .map(({ seat }) => `${seat.row}${seat.number}`)
    .join(", ");

  return (
    <Link
      href={
        order.status === "PAID"
          ? `/orders/${order.id}`
          : `/orders/${order.id}/checkout`
      }
      className="block rounded-2xl drop-shadow-[0_2px_10px_rgba(20,27,43,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:drop-shadow-[0_6px_16px_rgba(20,27,43,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <article className="overflow-hidden rounded-2xl bg-surface-container-lowest ticket-cutout">
        <div className="flex items-center justify-between gap-2 bg-primary px-4 py-2 text-on-primary">
          <div className="flex items-center gap-1.5 min-w-0">
            <HugeiconsIcon icon={Ticket02Icon} size={14} strokeWidth={2} />
            <span className="truncate text-[10px] font-extrabold tracking-[0.18em] uppercase">
              TOWA · {order.showtime.theater.type}
            </span>
          </div>
          <span
            className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${status.className}`}
          >
            {status.label}
          </span>
        </div>

        <div className="flex gap-3.5 p-4 pb-3.5">
          <div className="relative h-24 w-16 shrink-0 overflow-hidden rounded-lg bg-surface-container shadow-xs">
            <Image
              src={order.showtime.movie.posterUrl}
              alt={order.showtime.movie.title}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
            <div>
              <h2 className="truncate font-title-md text-title-md font-extrabold uppercase tracking-tight text-on-surface">
                {order.showtime.movie.title}
              </h2>
              <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-on-surface-variant">
                <HugeiconsIcon
                  icon={Location01Icon}
                  size={13}
                  className="shrink-0 text-primary"
                />
                <span className="truncate">
                  {order.showtime.theater.cinema.name} ·{" "}
                  {order.showtime.theater.name}
                </span>
              </p>
            </div>

            <p className="flex items-center gap-1.5 truncate text-xs font-semibold text-on-surface">
              <HugeiconsIcon
                icon={Calendar03Icon}
                size={13}
                className="shrink-0 text-primary"
              />
              <span className="truncate">
                {formatShowtime(order.showtime.startTime)}
              </span>
            </p>
          </div>
        </div>

        <div className="px-4">
          <div
            aria-hidden="true"
            className="w-full border-t-2 border-dashed border-outline-variant"
          />
        </div>

        <div className="flex h-[50px] items-center justify-between gap-3 px-4">
          <div className="flex min-w-0 items-center gap-2">
            <span className="text-[10px] font-bold tracking-wider uppercase text-outline">
              Kursi
            </span>
            <span className="truncate rounded-md bg-surface-container-low px-2 py-0.5 text-xs font-extrabold text-on-surface">
              {seatLabels}
            </span>
          </div>

          <span className="shrink-0 font-label-lg text-label-lg font-extrabold text-primary">
            {formatRupiah(order.totalPrice)}
          </span>
        </div>
      </article>
    </Link>
  );
}
