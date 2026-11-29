"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  Copy01Icon,
  CopyCheckIcon,
  Home01Icon,
  InformationCircleIcon,
  Ticket02Icon,
} from "@hugeicons/core-free-icons";
import { formatRupiah } from "@/lib/format";
import { useOrder } from "../hooks/use-order";
import { OrderHeader } from "../components/order-header";
import { TicketCard } from "../components/ticket-card";
import { OrderSummarySkeleton } from "../components/order-summary-skeleton";

interface TicketDetailPageProps {
  orderId: string;
}

export function TicketDetailPage({ orderId }: TicketDetailPageProps) {
  const { order, error } = useOrder(orderId);
  const [copied, setCopied] = useState(false);

  if (error || (order && order.status !== "PAID")) {
    notFound();
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-surface">
        <OrderHeader title="Detail Pesanan" />
        <main className="mx-auto w-full max-w-lg px-gutter pb-10">
          <OrderSummarySkeleton />
        </main>
      </div>
    );
  }

  const createdAt = new Date(order.createdAt);
  const createdLabel = `${new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(createdAt)} · ${new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  }).format(createdAt)} WIB`;
  const orderCode = order.id.replace(/-/g, "").slice(0, 8).toUpperCase();
  const seatCount = order.seats.length;
  const ticketPrice =
    seatCount > 0 ? order.totalPrice / seatCount : order.totalPrice;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(order.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-surface">
      <OrderHeader title="Detail Pesanan" />

      <main className="mx-auto w-full max-w-lg px-gutter pb-12 pt-5">
        <section className="flex flex-col gap-3 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-[0_1px_6px_rgba(20,27,43,0.04)]">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-tertiary-container px-2.5 py-1 font-label-sm text-label-sm font-bold text-on-tertiary-container">
              <HugeiconsIcon
                icon={CheckmarkCircle02Icon}
                size={14}
                strokeWidth={2.4}
              />
              Transaksi Berhasil
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              {createdLabel}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-outline-variant/40 pt-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-outline">
                Nomor Pesanan
              </p>
              <p className="truncate font-mono text-base font-extrabold tracking-tight text-on-surface">
                #{orderCode}
              </p>
            </div>
            <button
              type="button"
              aria-label="Salin Nomor Pesanan"
              onClick={handleCopy}
              className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-outline-variant/60 bg-surface-container-low px-3 py-2 text-on-surface transition-colors hover:bg-surface-container"
            >
              <HugeiconsIcon
                icon={copied ? CopyCheckIcon : Copy01Icon}
                size={16}
                className="text-primary"
              />
              <span className="font-label-md text-label-md font-semibold">
                {copied ? "Tersalin" : "Salin"}
              </span>
            </button>
          </div>
        </section>

        <div className="mt-4">
          <TicketCard order={order} />
        </div>

        <section className="mt-4 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-[0_1px_6px_rgba(20,27,43,0.04)]">
          <h3 className="font-label-lg text-label-lg font-bold text-on-surface">
            Rincian Pembayaran
          </h3>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-on-surface-variant">
                Harga Tiket ({seatCount}×)
              </span>
              <span className="font-semibold text-on-surface tabular-nums">
                {formatRupiah(ticketPrice)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-on-surface-variant">Biaya Layanan</span>
              <span className="font-semibold text-tertiary">Gratis</span>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t border-outline-variant/50 pt-3">
              <span className="font-label-lg text-label-lg font-bold text-on-surface">
                Total Pembayaran
              </span>
              <span className="font-headline-md text-headline-md font-extrabold text-primary tabular-nums">
                {formatRupiah(order.totalPrice)}
              </span>
            </div>
          </div>
        </section>

        <section className="mt-4 flex items-start gap-2.5 rounded-2xl border border-outline-variant/50 bg-surface-container-low p-4 text-on-surface-variant">
          <HugeiconsIcon
            icon={InformationCircleIcon}
            size={18}
            strokeWidth={2}
            className="mt-0.5 shrink-0 text-primary"
          />
          <div className="space-y-1 font-body-sm text-body-sm leading-relaxed">
            <p>
              Tunjukkan e-tiket atau nomor pesanan ke petugas{" "}
              <strong>15 menit</strong> sebelum film dimulai.
            </p>
            <p>
              Tiket yang sudah dibeli tidak dapat dibatalkan atau diubah
              jadwalnya.
            </p>
          </div>
        </section>

        <div className="mt-6 space-y-3">
          <Link
            href="/orders"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-label-lg text-label-lg font-bold text-on-primary shadow-sm transition-all hover:bg-primary-container active:scale-[0.99]"
          >
            <HugeiconsIcon icon={Ticket02Icon} size={18} strokeWidth={2.2} />
            <span>Kembali ke Pesanan Saya</span>
          </Link>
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

export default TicketDetailPage;
