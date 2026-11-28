"use client";

import Image from "next/image";
import { useMemo } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArmchairIcon,
  Calendar03Icon,
  Ticket02Icon,
} from "@hugeicons/core-free-icons";
import { formatOrderShowtime } from "@/lib/format";
import type { Order } from "../types";

interface TicketCardProps {
  order: Order;
}

export function TicketCard({ order }: TicketCardProps) {
  const seatLabels = order.seats
    .map(({ seat }) => `${seat.row}${seat.number}`)
    .join(", ");

  // Barcode dekoratif diturunkan deterministik dari id order (bukan angka acak)
  const barcodeBars = useMemo(() => {
    const widths = order.id
      .replace(/-/g, "")
      .slice(0, 24)
      .split("")
      .map((ch) => (ch.charCodeAt(0) % 5) + 2);
    const bars = widths.map((width, index) => ({
      width,
      x: widths.slice(0, index).reduce((sum, w) => sum + w + 3, 0),
    }));
    const total = widths.reduce((sum, w) => sum + w + 3, 0);
    return { bars, total };
  }, [order.id]);

  const ticketCode =
    order.id.replace(/-/g, "").slice(0, 12).toUpperCase().match(/.{1,4}/g)?.join(" ") ??
    order.id;

  const { date, time } = formatOrderShowtime(order.showtime.startTime);

  return (
    <div className="relative flex w-full flex-col">
      {/* Stub atas: film + kursi */}
      <div className="w-full rounded-t-2xl bg-surface-container-lowest p-4 shadow-sm">
        <div className="flex gap-4">
          <div className="relative h-36 w-24 shrink-0 overflow-hidden rounded-lg shadow-sm">
            <Image
              src={order.showtime.movie.posterUrl}
              alt={order.showtime.movie.title}
              fill
              sizes="96px"
              className="object-cover"
            />
            <div className="absolute left-1 top-1 rounded bg-secondary-container px-1.5 py-0.5 font-label-sm text-label-sm text-on-secondary-container shadow-sm">
              {order.showtime.theater.type}
            </div>
          </div>
          <div className="flex min-w-0 flex-1 flex-col justify-between">
            <div>
              <h2 className="truncate font-headline-sm text-headline-sm text-on-surface">
                {order.showtime.movie.title}
              </h2>
              <p className="mt-0.5 truncate font-body-md text-body-md text-on-surface-variant">
                {order.showtime.theater.cinema.name}
              </p>
              <p className="mt-0.5 font-body-sm text-body-sm text-on-surface-variant">
                {order.showtime.theater.name}
              </p>
            </div>
            <span className="mt-2 flex items-center gap-1 font-label-md text-label-md text-on-surface">
              <HugeiconsIcon
                icon={Calendar03Icon}
                size={16}
                className="text-secondary"
              />
              {date}, {time} WIB
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-surface-container-low p-3">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-container text-on-primary-container">
              <HugeiconsIcon icon={ArmchairIcon} size={20} />
            </div>
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                Kursi Pilihan
              </span>
              <span className="font-headline-sm text-headline-sm font-bold text-on-surface">
                {seatLabels}
              </span>
            </div>
          </div>
          <span className="rounded-full bg-surface-container-lowest px-2.5 py-1 font-label-md text-label-md text-primary shadow-sm">
            {order.seats.length} Tiket
          </span>
        </div>
      </div>

      {/* Perforasi + lubang sisi */}
      <div className="relative flex h-6 w-full items-center justify-between overflow-hidden bg-surface-container-lowest">
        <div className="-ml-3 h-6 w-6 rounded-full bg-surface" />
        <div className="mx-2 flex-1 border-b-2 border-dashed border-outline-variant/60" />
        <div className="-mr-3 h-6 w-6 rounded-full bg-surface" />
      </div>

      {/* Stub bawah: gate pass */}
      <div className="flex w-full flex-col items-center rounded-b-2xl bg-surface-container-lowest p-4 text-center shadow-sm">
        <div className="mb-2 flex items-center gap-1.5 text-primary">
          <HugeiconsIcon icon={Ticket02Icon} size={18} />
          <span className="font-label-sm text-label-sm font-bold uppercase tracking-widest">
            Pintu Masuk Bioskop (Gate Pass)
          </span>
        </div>
        <div className="flex w-full max-w-[280px] flex-col items-center rounded-lg px-4 py-2">
          <svg
            className="h-16 w-full text-on-surface"
            viewBox={`0 0 ${barcodeBars.total} 64`}
            fill="currentColor"
            preserveAspectRatio="none"
            role="img"
            aria-label={`Barcode tiket ${ticketCode}`}
          >
            {barcodeBars.bars.map((bar, index) => (
              <rect key={index} x={bar.x} y={0} width={bar.width} height={64} />
            ))}
          </svg>
          <span className="mt-2 font-label-md text-label-md font-mono tracking-[0.25em] text-on-surface-variant">
            {ticketCode}
          </span>
        </div>
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-surface-container-high px-3 py-1">
          <span className="h-2 w-2 animate-pulse rounded-full bg-tertiary" />
          <span className="font-label-sm text-label-sm text-on-surface">
            Siap Dipindai di Pintu Masuk
          </span>
        </div>
      </div>
    </div>
  );
}
