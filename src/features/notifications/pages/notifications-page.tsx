"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, Notification02Icon } from "@hugeicons/core-free-icons";
import { authClient } from "@/lib/auth-client";
import { useNotifications } from "../hooks/use-notifications";
import { NotificationItemRow } from "../components/notification-item-row";

export function NotificationsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const isAuthenticated = Boolean(session);
  const {
    items,
    unreadCount,
    isLoading,
    error,
    refresh,
    markAsRead,
    markAllAsRead,
  } = useNotifications(isAuthenticated);

  return (
    <div className="min-h-screen bg-surface">
      <header className="sticky top-0 w-full z-40 pt-safe bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-outline-variant/50">
        <div className="h-16 px-gutter flex items-center justify-between gap-space-sm">
          <div className="flex items-center gap-space-xs min-w-0">
            <button
              type="button"
              aria-label="Kembali"
              onClick={() => router.back()}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-on-surface rounded-full hover:bg-surface-container-high transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={24} strokeWidth={2} />
            </button>
            <h1 className="font-headline-sm text-headline-sm font-bold text-on-surface truncate">
              Notifikasi
            </h1>
          </div>

          {isAuthenticated && unreadCount > 0 && (
            <button
              type="button"
              onClick={() => void markAllAsRead()}
              className="text-xs font-bold text-primary hover:underline cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Tandai semua dibaca
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl px-gutter py-space-md">
        {isPending || (isAuthenticated && isLoading && items.length === 0) ? (
          <div className="overflow-hidden rounded-2xl border border-outline-variant/60 bg-surface-container-lowest divide-y divide-outline-variant/50 animate-pulse">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex items-start gap-3 p-4">
                <div className="h-9 w-9 shrink-0 rounded-full bg-surface-container" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-1/2 rounded bg-surface-container" />
                  <div className="h-3.5 w-full rounded bg-surface-container-low" />
                  <div className="h-3 w-20 rounded bg-surface-container-low" />
                </div>
              </div>
            ))}
          </div>
        ) : !isAuthenticated ? (
          <div className="rounded-2xl border border-outline-variant/60 bg-surface-container-lowest p-space-xl text-center">
            <p className="text-title-md font-bold text-on-surface">
              Masuk untuk melihat notifikasi
            </p>
            <p className="mt-1 text-sm text-on-surface-variant">
              Status pesanan dan pembayaran tiketmu akan tampil di sini.
            </p>
            <Link
              href="/sign-in?next=%2Fnotifications"
              className="mt-4 inline-flex h-11 items-center justify-center rounded-xl bg-primary px-6 text-label-md font-bold text-on-primary transition-colors hover:bg-primary-container"
            >
              Masuk Sekarang
            </Link>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-outline-variant/60 bg-surface-container-lowest p-space-lg text-center">
            <p className="text-sm text-on-surface-variant">{error}</p>
            <button
              type="button"
              onClick={() => void refresh()}
              className="mt-3 rounded-xl bg-primary px-5 py-2 text-xs font-bold text-on-primary hover:bg-primary-container cursor-pointer"
            >
              Coba Lagi
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-outline-variant/60 bg-surface-container-lowest p-space-xl text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface-container text-on-surface-variant">
              <HugeiconsIcon icon={Notification02Icon} size={24} />
            </div>
            <p className="mt-3 text-title-md font-bold text-on-surface">
              Belum ada notifikasi
            </p>
            <p className="mt-1 text-sm text-on-surface-variant">
              Pesanan dan konfirmasi pembayaran tiketmu akan muncul di sini.
            </p>
            <Link
              href="/"
              className="mt-4 inline-flex h-11 items-center justify-center rounded-xl bg-primary px-6 text-label-md font-bold text-on-primary transition-colors hover:bg-primary-container"
            >
              Cari Film
            </Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-outline-variant/60 bg-surface-container-lowest divide-y divide-outline-variant/50">
            {items.map((item) => (
              <NotificationItemRow
                key={item.id}
                item={item}
                onSelect={(selected) => void markAsRead(selected.id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default NotificationsPage;
