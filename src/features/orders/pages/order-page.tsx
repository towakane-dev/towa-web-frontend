"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Ticket02Icon,
} from "@hugeicons/core-free-icons";
import { formatOrderShowtime } from "@/lib/format";
import { useOrder, useOrderCountdown } from "../hooks/use-order";
import { usePayment } from "@/features/payments/hooks/use-payment";
import { OrderHeader } from "../components/order-header";
import { OrderNote } from "../components/order-note";
import { OrderSummarySkeleton } from "../components/order-summary-skeleton";
import { OrderTicketSummary } from "../components/order-ticket-summary";

interface OrderPageProps {
  orderId: string;
}

export function OrderPage({ orderId }: OrderPageProps) {
  const router = useRouter();
  const { order, error } = useOrder(orderId);
  const remainingSeconds = useOrderCountdown(order?.expiresAt);
  const { isProcessing, error: paymentError, createPayment } = usePayment();

  const handleContinuePayment = async () => {
    if (!order) return;

    const payment = await createPayment(order.id);
    if (payment?.paymentUrl) {
      window.location.href = payment.paymentUrl;
    }
  };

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
        <OrderHeader />
        <main className="mx-auto w-full max-w-lg px-gutter pb-10">
          <OrderSummarySkeleton />
        </main>
      </div>
    );
  }

  const { date: formattedDate, time: formattedTime } = formatOrderShowtime(
    order.showtime.startTime,
  );
  const countdownLabel =
    remainingSeconds === null
      ? "--:--"
      : `${String(Math.floor(remainingSeconds / 60)).padStart(2, "0")}:${String(
          remainingSeconds % 60,
        ).padStart(2, "0")}`;
  const isPaid = order.status === "PAID";
  const isExpired = order.status !== "PENDING" || remainingSeconds === 0;

  return (
    <div className="min-h-screen bg-surface">
      <OrderHeader title="Ringkasan Pesanan" />

      <main className="mx-auto w-full max-w-lg px-gutter pb-12 pt-5">
        <div
          className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 ${
            isPaid
              ? "border-tertiary-container bg-tertiary-container/80 text-on-tertiary-container"
              : isExpired
                ? "border-outline-variant/70 bg-surface-container-high text-on-surface-variant"
                : "border-primary/20 bg-primary-fixed/50 text-primary"
          }`}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <HugeiconsIcon
              icon={isPaid ? CheckmarkCircle02Icon : Clock01Icon}
              size={18}
              strokeWidth={2.2}
              className="shrink-0"
            />
            <span className="font-label-md text-label-md font-bold">
              {isPaid
                ? "Pembayaran telah terkonfirmasi"
                : isExpired
                  ? "Waktu pembayaran telah berakhir"
                  : "Selesaikan pembayaran dalam"}
            </span>
          </div>

          {!isPaid && !isExpired && (
            <span className="shrink-0 rounded-lg bg-primary px-2.5 py-1 font-mono text-xs font-extrabold text-on-primary tabular-nums">
              {countdownLabel}
            </span>
          )}
        </div>

        <div className="mt-5 space-y-4">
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
                : isExpired
                  ? {
                      label: "Kedaluwarsa",
                      className:
                        "border-on-primary/20 bg-on-primary/15 text-on-primary/80",
                    }
                  : {
                      label: "Menunggu",
                      className:
                        "border-transparent bg-secondary-container text-on-secondary-container",
                    }
            }
          />

          <OrderNote />

          <div className="pt-1 space-y-3">
            {isPaid ? (
              <Link
                href={`/orders/${order.id}`}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-label-lg text-label-lg font-bold text-on-primary shadow-sm transition-all hover:bg-primary-container active:scale-[0.99]"
              >
                <HugeiconsIcon icon={Ticket02Icon} size={18} strokeWidth={2.2} />
                <span>Lihat E-Tiket</span>
              </Link>
            ) : (
              <button
                type="button"
                disabled={isExpired || isProcessing}
                onClick={handleContinuePayment}
                className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary font-label-lg text-label-lg font-bold text-on-primary shadow-sm transition-all hover:bg-primary-container active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-surface-container-highest disabled:text-on-surface-variant/60 disabled:shadow-none"
              >
                <span>
                  {isProcessing ? "Mengalihkan ke Pembayaran..." : "Bayar Sekarang"}
                </span>
                {!isProcessing && (
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={18}
                    strokeWidth={2.2}
                  />
                )}
              </button>
            )}

            {paymentError && (
              <p className="rounded-xl border border-primary/20 bg-primary-fixed/40 px-3.5 py-2 text-center font-body-sm text-body-sm font-medium text-primary">
                {paymentError}
              </p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default OrderPage;
