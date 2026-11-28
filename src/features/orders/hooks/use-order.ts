"use client";

import { useEffect, useState } from "react";
import { ApiError } from "@/lib/api";
import { orderService } from "../services/order-service";
import type { Order } from "../types";

export function useOrder(orderId: string) {
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    orderService
      .getById(orderId)
      .then((data) => {
        if (active) setOrder(data);
      })
      .catch((cause) => {
        if (!active) return;
        setError(
          cause instanceof ApiError
            ? cause.message
            : "Order tidak dapat dimuat. Silakan coba lagi.",
        );
      });

    return () => {
      active = false;
    };
  }, [orderId]);

  return { order, error };
}

export function useOrderCountdown(expiresAt: string | undefined) {
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);

  useEffect(() => {
    if (!expiresAt) return;

    const updateCountdown = () => {
      setRemainingSeconds(
        Math.max(
          0,
          Math.ceil((new Date(expiresAt).getTime() - Date.now()) / 1000),
        ),
      );
    };

    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(timer);
  }, [expiresAt]);

  return remainingSeconds;
}
