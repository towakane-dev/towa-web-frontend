"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckIcon } from "@hugeicons/core-free-icons";
import { formatOrderShowtime } from "@/lib/format";
import { usePaidOrder } from "../hooks/use-paid-order";
import { OrderDetails } from "../components/order-details";
import { OrderHeader } from "../components/order-header";
import { OrderMovieCard } from "../components/order-movie-card";
import { OrderSummarySkeleton } from "../components/order-summary-skeleton";

interface PaymentSuccessPageProps {
  orderId: string;
}

export function PaymentSuccessPage({ orderId }: PaymentSuccessPageProps) {
  const router = useRouter();
  const { order, error } = usePaidOrder(orderId);

  if (error) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center justify-center gap-3 px-gutter text-center">
        <h1 className="font-headline-md text-headline-md font-bold">
          Order tidak ditemukan
        </h1>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          {error}
        </p>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-xl border border-outline px-4 py-2 font-label-md text-label-md font-bold"
        >
          Kembali
        </button>
      </main>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-surface">
        <OrderHeader />
        <main className="mx-auto w-full max-w-md px-gutter pb-8">
          <OrderSummarySkeleton />
        </main>
      </div>
    );
  }

  const isPaid = order.status === "PAID";
  const { date: formattedDate, time: formattedTime } = formatOrderShowtime(
    order.showtime.startTime,
  );

  return (
    <div className="min-h-screen bg-surface">
      <OrderHeader />
      <main className="mx-auto w-full max-w-md px-gutter pb-8">
      <div
        className={`mt-4 rounded-xl border px-4 py-2.5 text-center font-label-md text-label-md font-bold ${
          isPaid
            ? "border-tertiary-container bg-tertiary-container text-on-tertiary-container"
            : order.status === "PENDING"
              ? "border-secondary-fixed bg-secondary-fixed text-secondary"
              : "border-outline-variant bg-surface-container-high text-on-surface-variant"
        }`}
      >
        {isPaid
          ? "Pembayaran berhasil"
          : order.status === "PENDING"
            ? "Pembayaran sedang diproses. Halaman akan diperbarui otomatis."
            : "Pembayaran tidak selesai"}
      </div>

      {isPaid && (
        <div className="mt-6 flex flex-col items-center text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-tertiary-container text-on-tertiary-container">
            <HugeiconsIcon icon={CheckIcon} size={32} strokeWidth={2.5} />
          </span>
          <h1 className="mt-3 font-headline-md text-headline-md font-bold">
            Pembayaran Berhasil!
          </h1>
          <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
            E-tiket{" "}
            <span className="font-semibold">{order.showtime.movie.title}</span>{" "}
            sudah terkonfirmasi. Selamat menonton!
          </p>
        </div>
      )}

      <div className="space-y-4 py-4">
        <OrderMovieCard
          order={order}
          formattedDate={formattedDate}
          formattedTime={formattedTime}
        />
        <OrderDetails order={order} />
      </div>

      <div className="space-y-3">
        <Link
          href="/"
          className="flex h-12 w-full items-center justify-center rounded-xl bg-primary font-label-lg text-label-lg font-bold text-on-primary transition-colors hover:bg-primary-container"
        >
          Kembali ke Beranda
        </Link>
        <Link
          href={`/order/${orderId}`}
          className="flex h-12 w-full items-center justify-center rounded-xl border border-outline font-label-lg text-label-lg font-bold text-on-surface transition-colors hover:bg-surface-container"
        >
          Lihat Detail Order
        </Link>
      </div>
      </main>
    </div>
  );
}

export default PaymentSuccessPage;
