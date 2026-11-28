import Image from "next/image";
import type { Order } from "../types";

interface OrderMovieCardProps {
  order: Order;
  formattedDate: string;
  formattedTime: string;
}

export function OrderMovieCard({
  order,
  formattedDate,
  formattedTime,
}: OrderMovieCardProps) {
  return (
    <section className="flex gap-4 rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-4">
      <div className="relative h-36 w-24 shrink-0 overflow-hidden rounded-lg bg-surface-container">
        <Image
          src={order.showtime.movie.posterUrl}
          alt={order.showtime.movie.title}
          fill
          sizes="96px"
          className="object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
        <div>
          <p className="font-label-md text-label-md font-extrabold italic tracking-tight text-primary">
            TOWA CINEMA
          </p>
          <h2 className="mt-1 truncate font-headline-sm text-headline-sm font-extrabold uppercase leading-tight">
            {order.showtime.movie.title}
          </h2>
        </div>
        <div className="space-y-0.5">
          <p className="truncate font-body-sm text-body-sm font-semibold text-on-surface">
            {order.showtime.theater.cinema.name},{" "}
            {order.showtime.theater.name}
          </p>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {formattedDate}, {formattedTime}
          </p>
        </div>
      </div>
    </section>
  );
}
