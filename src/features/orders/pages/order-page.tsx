"use client";

import { useRouter } from "next/navigation";
import { formatOrderShowtime } from "@/lib/format";
import { useOrder, useOrderCountdown } from "../hooks/use-order";
import { usePayment } from "@/features/payments/hooks/use-payment";
import { OrderDetails } from "../components/order-details";
import { OrderHeader } from "../components/order-header";
import { OrderMovieCard } from "../components/order-movie-card";
import { OrderNote } from "../components/order-note";
import { OrderSummarySkeleton } from "../components/order-summary-skeleton";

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

  const { date: formattedDate, time: formattedTime } = formatOrderShowtime(
    order.showtime.startTime,
  );
  const countdownLabel =
    remainingSeconds === null
      ? "-- : --"
      : `${String(Math.floor(remainingSeconds / 60)).padStart(2, "0")} : ${String(
          remainingSeconds % 60,
        ).padStart(2, "0")}`;
  const isPaid = order.status === "PAID";
  const isExpired = order.status !== "PENDING" || remainingSeconds === 0;

  return (
    <div className="min-h-screen bg-surface">
      <OrderHeader />
      <main className="mx-auto w-full max-w-md px-gutter pb-8">
      <div
        className={`mt-4 border px-4 py-2.5 text-center font-label-md text-label-md font-bold ${
          isPaid
            ? "border-primary bg-primary text-on-primary"
            : isExpired
              ? "border-outline-variant bg-surface-container-high text-on-surface-variant"
              : "border-primary-fixed bg-primary-fixed text-primary"
        }`}
      >
        {isPaid ? "Pembayaran berhasil" : isExpired ? "Waktu pembayaran telah berakhir" : "Selesaikan transaksi dalam "}
        {!isPaid && !isExpired && <span className="font-extrabold">{countdownLabel}</span>}
      </div>

      <div className="space-y-4 py-4">
        <OrderMovieCard
          order={order}
          formattedDate={formattedDate}
          formattedTime={formattedTime}
        />
        <OrderDetails order={order} />
        <OrderNote />
        <button
          type="button"
          disabled={isExpired || isProcessing}
          onClick={handleContinuePayment}
          className="flex h-12 w-full items-center justify-center rounded-xl bg-primary font-label-lg text-label-lg font-bold text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:bg-surface-container-highest disabled:text-on-surface-variant/60"
        >
          {isProcessing ? "Memproses..." : "Lanjut ke pembayaran"}
        </button>
        {paymentError && (
          <p className="text-center font-body-sm text-body-sm text-primary">
            {paymentError}
          </p>
        )}
      </div>
      </main>
    </div>
  );
}

export default OrderPage;
