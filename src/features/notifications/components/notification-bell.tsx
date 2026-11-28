"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Notification02Icon } from "@hugeicons/core-free-icons";
import { useNotifications } from "../hooks/use-notifications";
import { NotificationItemRow } from "./notification-item-row";

interface NotificationBellProps {
  isAuthenticated: boolean;
}

const PREVIEW_LIMIT = 5;

export function NotificationBell({ isAuthenticated }: NotificationBellProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    items,
    unreadCount,
    isLoading,
    error,
    refresh,
    markAsRead,
    markAllAsRead,
  } = useNotifications(isAuthenticated);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function handleToggle() {
    const nextOpen = !isOpen;
    setIsOpen(nextOpen);
    if (nextOpen && isAuthenticated) {
      void refresh();
    }
  }

  const previewItems = items.slice(0, PREVIEW_LIMIT);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label="Notifikasi"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        onClick={handleToggle}
        className="relative flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-low transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <HugeiconsIcon
          icon={Notification02Icon}
          size={22}
          strokeWidth={1.5}
          color="currentColor"
        />
        {isAuthenticated && unreadCount > 0 && (
          <span
            aria-label={`${unreadCount} notifikasi belum dibaca`}
            className="absolute top-1 right-1 flex min-w-[18px] h-[18px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-on-primary ring-2 ring-surface-container-lowest"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Daftar Notifikasi"
          className="absolute right-0 top-full mt-2 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-lowest shadow-lg z-50"
        >
          <div className="flex items-center justify-between border-b border-outline-variant/60 px-4 py-3">
            <h2 className="text-label-md font-bold text-on-surface">
              Notifikasi
            </h2>
            {isAuthenticated && unreadCount > 0 && (
              <button
                type="button"
                onClick={() => void markAllAsRead()}
                className="text-xs font-semibold text-primary hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                Tandai semua dibaca
              </button>
            )}
          </div>

          {!isAuthenticated ? (
            <div className="px-4 py-6 text-center">
              <p className="text-xs text-on-surface-variant">
                Masuk untuk melihat notifikasi pesanan tiketmu.
              </p>
              <Link
                href="/sign-in"
                onClick={() => setIsOpen(false)}
                className="mt-3 inline-flex items-center justify-center rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-on-primary hover:bg-primary-container transition-colors"
              >
                Masuk
              </Link>
            </div>
          ) : isLoading && items.length === 0 ? (
            <div className="space-y-3 p-4 animate-pulse">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="h-9 w-9 shrink-0 rounded-full bg-surface-container" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3.5 w-2/3 rounded bg-surface-container" />
                    <div className="h-3 w-full rounded bg-surface-container-low" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="px-4 py-6 text-center">
              <p className="text-xs text-on-surface-variant">{error}</p>
              <button
                type="button"
                onClick={() => void refresh()}
                className="mt-2 text-xs font-bold text-primary hover:underline cursor-pointer"
              >
                Coba lagi
              </button>
            </div>
          ) : previewItems.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="text-label-md font-semibold text-on-surface">
                Belum ada notifikasi
              </p>
              <p className="mt-1 text-xs text-on-surface-variant">
                Informasi pesanan dan pembayaran tiketmu akan muncul di sini.
              </p>
            </div>
          ) : (
            <div className="max-h-80 divide-y divide-outline-variant/50 overflow-y-auto">
              {previewItems.map((item) => (
                <NotificationItemRow
                  key={item.id}
                  item={item}
                  onSelect={(selected) => {
                    void markAsRead(selected.id);
                    setIsOpen(false);
                  }}
                />
              ))}
            </div>
          )}

          {isAuthenticated && (
            <div className="border-t border-outline-variant/60 px-4 py-2.5 text-center">
              <Link
                href="/notifications"
                onClick={() => setIsOpen(false)}
                className="text-xs font-bold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                Lihat semua notifikasi
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
