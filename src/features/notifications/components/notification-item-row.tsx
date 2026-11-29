"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AlertCircleIcon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Ticket02Icon,
} from "@hugeicons/core-free-icons";
import type { NotificationItem, NotificationType } from "../types";

interface NotificationItemRowProps {
  item: NotificationItem;
  onSelect: (item: NotificationItem) => void;
}

function formatRelativeTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  if (Number.isNaN(diffMs) || diffMs < 60_000) {
    return "Baru saja";
  }

  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 60) {
    return `${minutes} menit lalu`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `${hours} jam lalu`;
  }

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(isoDate));
}

function getBadgeStyle(type: NotificationType) {
  switch (type) {
    case "PAYMENT_SUCCESS":
      return {
        icon: CheckmarkCircle02Icon,
        className: "bg-on-tertiary-container text-tertiary",
      };
    case "PAYMENT_FAILED":
      return {
        icon: AlertCircleIcon,
        className: "bg-primary-fixed text-error",
      };
    case "ORDER_EXPIRED":
      return {
        icon: Clock01Icon,
        className: "bg-secondary-fixed text-secondary",
      };
    default:
      return {
        icon: Ticket02Icon,
        className: "bg-primary-fixed/70 text-primary",
      };
  }
}

export function NotificationItemRow({
  item,
  onSelect,
}: NotificationItemRowProps) {
  const badge = getBadgeStyle(item.type);
  const href = item.orderId
    ? item.type === "PAYMENT_SUCCESS"
      ? `/orders/${item.orderId}`
      : `/orders/${item.orderId}/checkout`
    : "/orders";

  return (
    <Link
      href={href}
      onClick={() => onSelect(item)}
      className={`flex items-start gap-3 px-4 py-3 transition-colors hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset ${
        item.isRead ? "bg-surface-container-lowest" : "bg-primary-fixed/25"
      }`}
    >
      <span
        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${badge.className}`}
      >
        <HugeiconsIcon icon={badge.icon} size={18} strokeWidth={1.8} />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="text-label-md font-bold text-on-surface leading-snug">
            {item.title}
          </p>
          {!item.isRead && (
            <span
              aria-label="Belum dibaca"
              className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary"
            />
          )}
        </div>
        <p className="mt-0.5 text-xs text-on-surface-variant leading-relaxed line-clamp-2">
          {item.message}
        </p>
        <p className="mt-1 text-[11px] font-medium text-outline">
          {formatRelativeTime(item.createdAt)}
        </p>
      </div>
    </Link>
  );
}
