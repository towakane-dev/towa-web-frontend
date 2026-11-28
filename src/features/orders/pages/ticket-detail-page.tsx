"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckIcon, Copy01Icon, CopyCheckIcon } from "@hugeicons/core-free-icons";
import { formatRupiah } from "@/lib/format";
import { useOrder } from "../hooks/use-order";
import { OrderDetails } from "../components/order-details";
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
      <main className="mx-auto min-h-screen w-full max-w-md bg-surface px-gutter pb-8 pt-4">
        <OrderSummarySkeleton />
      </main>
    );
  }

  const createdAt = new Date(order.createdAt);
  const createdLabel = `${new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(createdAt)} • ${new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  }).format(createdAt)} WIB`;
  const orderCode = order.id.replace(/-/g, "").slice(0, 8).toUpperCase();

  const handleCopy = async () => {
    await navigator.clipboard.writeText(order.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-md bg-surface px-gutter pb-8 pt-4">
      {/* Status transaksi */}
      <div className="flex flex-col gap-3 rounded-xl bg-surface-container-lowest p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-tertiary-container/15 px-3 py-1 font-label-md text-label-md text-tertiary">
            <HugeiconsIcon icon={CheckIcon} size={16} />
            Transaksi Berhasil
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {createdLabel}
          </span>
        </div>
        <div className="flex items-center justify-between pt-1">
          <div className="flex min-w-0 flex-col">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
              Nomor Pesanan
            </span>
            <span className="truncate font-headline-md text-headline-md tracking-tight text-on-surface">
              {orderCode}
            </span>
          </div>
          <button
            type="button"
            aria-label="Salin Nomor Pesanan"
            onClick={handleCopy}
            className="relative flex items-center gap-1.5 rounded-lg bg-surface-container-low px-3 py-2 text-on-surface transition-colors hover:bg-surface-container"
          >
            <HugeiconsIcon
              icon={copied ? CopyCheckIcon : Copy01Icon}
              size={18}
              className="text-primary"
            />
            <span className="font-label-md text-label-md">
              {copied ? "Tersalin" : "Salin"}
            </span>
          </button>
        </div>
      </div>

      {/* E-tiket */}
      <div className="mt-4">
        <TicketCard order={order} />
      </div>

      {/* Rincian pembayaran */}
      <div className="mt-4">
        <OrderDetails order={order} />
      </div>

      {/* Kebijakan */}
      <div className="mt-4 flex flex-col gap-2 rounded-xl bg-secondary-fixed/30 p-4">
        <h3 className="font-label-lg text-label-lg text-on-secondary-fixed-variant">
          Informasi Penting &amp; Kebijakan
        </h3>
        <p className="font-body-sm text-body-sm text-on-secondary-fixed-variant">
          Tunjukkan barcode ke petugas{" "}
          <strong>15 menit</strong> sebelum film dimulai.
        </p>
        <p className="font-body-sm text-body-sm text-on-secondary-fixed-variant">
          Tiket yang sudah dibeli bersifat mengikat dan{" "}
          <strong>tidak dapat dibatalkan atau ditukar</strong>.
        </p>
      </div>

      {/* Total ringkas */}
      <div className="mt-4 flex items-center justify-between rounded-xl bg-surface-container-lowest p-4 shadow-sm">
        <span className="font-label-lg text-label-lg font-bold text-on-surface">
          Total Pembayaran
        </span>
        <span className="font-headline-md text-headline-md font-bold text-primary">
          {formatRupiah(order.totalPrice)}
        </span>
      </div>

      {/* CTA */}
      <div className="mt-4 space-y-3">
        <Link
          href="/orders"
          className="flex h-12 w-full items-center justify-center rounded-xl border border-outline font-label-lg text-label-lg font-bold text-on-surface transition-colors hover:bg-surface-container"
        >
          Kembali ke Pesanan Saya
        </Link>
        <Link
          href="/"
          className="flex h-12 w-full items-center justify-center rounded-xl bg-primary font-label-lg text-label-lg font-bold text-on-primary transition-colors hover:bg-primary-container"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}

export default TicketDetailPage;
