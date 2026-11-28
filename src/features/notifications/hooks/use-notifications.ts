"use client";

import { useCallback, useEffect, useState } from "react";
import { notificationService } from "../services/notification-service";
import type { NotificationItem } from "../types";

export function useNotifications(enabled: boolean) {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNotifications = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await notificationService.getMyNotifications();
      setItems(data.items);
      setUnreadCount(data.unreadCount);
    } catch {
      setError("Notifikasi tidak dapat dimuat. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!enabled) {
      setItems([]);
      setUnreadCount(0);
      setError(null);
      setIsLoading(false);
      return;
    }

    let active = true;
    setIsLoading(true);
    setError(null);

    notificationService
      .getMyNotifications()
      .then((data) => {
        if (!active) return;
        setItems(data.items);
        setUnreadCount(data.unreadCount);
      })
      .catch(() => {
        if (!active) return;
        setError("Notifikasi tidak dapat dimuat. Silakan coba lagi.");
      })
      .finally(() => {
        if (!active) return;
        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [enabled]);

  const markAsRead = useCallback(async (id: string) => {
    const target = items.find((item) => item.id === id);
    if (!target || target.isRead) {
      return;
    }

    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isRead: true } : item)),
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));

    try {
      await notificationService.markAsRead(id);
    } catch {
      setItems((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, isRead: false } : item,
        ),
      );
      setUnreadCount((prev) => prev + 1);
    }
  }, [items]);

  const markAllAsRead = useCallback(async () => {
    if (unreadCount === 0) {
      return;
    }

    const previousItems = items;
    const previousUnread = unreadCount;

    setItems((prev) => prev.map((item) => ({ ...item, isRead: true })));
    setUnreadCount(0);

    try {
      await notificationService.markAllAsRead();
    } catch {
      setItems(previousItems);
      setUnreadCount(previousUnread);
    }
  }, [items, unreadCount]);

  return {
    items,
    unreadCount,
    isLoading,
    error,
    refresh: fetchNotifications,
    markAsRead,
    markAllAsRead,
  };
}
