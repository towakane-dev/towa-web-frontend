"use client";

import Link from "next/link";
import { useMyOrders } from "../hooks/use-my-orders";
import { MyOrdersHeader } from "../components/my-orders-header";
import { OrderListItem } from "../components/order-list-item";
import { OrderListSkeleton } from "../components/order-list-skeleton";

export function MyOrdersPage() {
  const { orders, error } = useMyOrders();

  return (
    <div className="min-h-screen bg-surface">
      <MyOrdersHeader />
      <main className="mx-auto w-full max-w-md px-gutter pb-8">

      {error && (
        <div className="mt-4 rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-5 text-center font-body-sm text-body-sm text-on-surface-variant">
          {error}
        </div>
      )}

      {!error && !orders && (
        <div className="mt-4">
          <OrderListSkeleton />
        </div>
      )}

      {!error && orders && orders.filter((order) => order.status === "PAID").length === 0 && (
        <div className="mt-4 rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-5 text-center">
          <p className="font-body-md text-body-md font-semibold">
            Belum ada tiket
          </p>
          <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
            Yuk pilih film favoritmu dan amankan kursinya!
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex h-11 items-center justify-center rounded-xl bg-primary px-6 font-label-md text-label-md font-bold text-on-primary transition-colors hover:bg-primary-container"
          >
            Cari Film
          </Link>
        </div>
      )}

      {!error && orders && orders.some((order) => order.status === "PAID") && (
        <div className="mt-4 space-y-3">
          {orders
            .filter((order) => order.status === "PAID")
            .map((order) => (
              <OrderListItem key={order.id} order={order} />
            ))}
        </div>
      )}
      </main>
    </div>
  );
}

export default MyOrdersPage;
