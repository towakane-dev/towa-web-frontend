"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  Clock01Icon,
  Home01Icon,
  Ticket02Icon,
} from "@hugeicons/core-free-icons";
import MascotCheer from "@/assets/mascot-cheer.webp";
import { formatOrderShowtime } from "@/lib/format";
import { usePaidOrder } from "../hooks/use-paid-order";
import { OrderHeader } from "../components/order-header";
import { OrderSummarySkeleton } from "../components/order-summary-skeleton";
import { OrderTicketSummary } from "../components/order-ticket-summary";

interface PaymentSuccessPageProps {
  orderId: string;
}

export function PaymentSuccessPage({ orderId }: PaymentSuccessPageProps) {
  const router = useRouter();
  const { order, error } = usePaidOrder(orderId);

  if (error) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-lg flex-col items-center justify-center gap-3 px-gutter text-center">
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
        <OrderHeader title="Status Pembayaran" />
        <main className="mx-auto w-full max-w-lg px-gutter pb-10">
          <OrderSummarySkeleton />
        </main>
      </div>
    );
  }

  const isPaid = order.status === "PAID";
  const isPending = order.status === "PENDING";
  const { date: formattedDate, time: formattedTime } = formatOrderShowtime(
    order.showtime.startTime,
  );

  return (
    <div className="min-h-screen bg-surface">
      <OrderHeader title="Status Pembayaran" />

      <main className="mx-auto w-full max-w-lg px-gutter pb-12 pt-6">
        {isPaid ? (
          <section className="mb-6 flex flex-col items-center text-center">
            <div className="relative flex h-24 w-24 items-center justify-center">
              <Image
                src={MascotCheer}
                alt="towa mascot cheering"
                fill
                sizes="96px"
                className="object-contain"
              />
            </div>
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-tertiary-container px-3 py-1 font-label-sm text-label-sm font-bold text-on-tertiary-container">
              <HugeiconsIcon
                icon={CheckmarkCircle02Icon}
                size={15}
                strokeWidth={2.4}
              />
              <span>Pembayaran Terkonfirmasi</span>
            </div>
            <h1 className="mt-2.5 font-headline-md text-headline-md font-extrabold text-on-surface">
              Tiketmu Sudah Siap!
            </h1>
            <p className="mt-1 max-w-xs font-body-sm text-body-sm text-on-surface-variant">
              E-tiket untuk{" "}
              <span className="font-semibold text-on-surface">
                {order.showtime.movie.title}
              </span>{" "}
              sudah aktif. Selamat menonton!
            </p>
          </section>
        ) : isPending ? (
          <section className="mb-6 flex flex-col items-center rounded-2xl border border-secondary-fixed bg-secondary-fixed/50 px-5 py-5 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container animate-pulse">
              <HugeiconsIcon icon={Clock01Icon} size={22} strokeWidth={2.2} />
            </span>
            <h1 className="mt-3 font-headline-sm text-headline-sm font-extrabold text-on-surface">
              Memverifikasi Pembayaran...
            </h1>
            <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
              Halaman akan diperbarui otomatis begitu konfirmasi dari Xendit
              diterima.
            </p>
          </section>
        ) : (
          <section className="mb-6 rounded-2xl border border-outline-variant/60 bg-surface-container-high px-5 py-4 text-center">
            <h1 className="font-headline-sm text-headline-sm font-bold text-on-surface">
              Pembayaran Tidak Selesai
            </h1>
            <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
              Pesanan ini sudah berakhir atau dibatalkan.
            </p>
          </section>
        )}

        <OrderTicketSummary
          order={order}
          formattedDate={formattedDate}
          formattedTime={formattedTime}
          statusBadge={
            isPaid
              ? {
                  label: "Lunas",
                  className:
                    "border-on-primary/30 bg-on-primary/20 text-on-primary",
                }
              : isPending
                ? {
                    label: "Memproses",
                    className:
                      "border-transparent bg-secondary-container text-on-secondary-container",
                  }
                : {
                    label: "Gagal",
                    className:
                      "border-on-primary/20 bg-on-primary/15 text-on-primary/80",
                  }
          }
        />

        <div className="mt-6 space-y-3">
          {isPaid ? (
            <Link
              href={`/orders/${orderId}`}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-label-lg text-label-lg font-bold text-on-primary shadow-sm transition-all hover:bg-primary-container active:scale-[0.99]"
            >
              <HugeiconsIcon icon={Ticket02Icon} size={18} strokeWidth={2.2} />
              <span>Lihat E-Tiket</span>
            </Link>
          ) : (
            <Link
              href={`/orders/${orderId}/checkout`}
              className="flex h-12 w-full items-center justify-center rounded-xl bg-primary font-label-lg text-label-lg font-bold text-on-primary shadow-sm transition-all hover:bg-primary-container active:scale-[0.99]"
            >
              Lihat Detail Pesanan
            </Link>
          )}

          <Link
            href="/"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-outline-variant bg-surface-container-lowest font-label-lg text-label-lg font-bold text-on-surface transition-colors hover:bg-surface-container"
          >
            <HugeiconsIcon icon={Home01Icon} size={18} strokeWidth={2} />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </main>
    </div>
  );
}

export default PaymentSuccessPage;
