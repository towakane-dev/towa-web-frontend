"use client";

import { useEffect, useState } from "react";
import { ApiError } from "@/lib/api";
import { orderService } from "../services/order-service";
import type { Order } from "../types";

const POLL_INTERVAL_MS = 3000;
const POLL_TIMEOUT_MS = 60_000;

export function usePaidOrder(orderId: string) {
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const startedAt = Date.now();

    const fetchOrder = async () => {
      try {
        const data = await orderService.getById(orderId);
        if (!active) return;
        setOrder(data);
        if (
          data.status === "PAID" ||
          Date.now() - startedAt >= POLL_TIMEOUT_MS
        ) {
          window.clearInterval(timer);
        }
      } catch (cause) {
        if (!active) return;
        setError(
          cause instanceof ApiError
            ? cause.message
            : "Order tidak dapat dimuat. Silakan coba lagi.",
        );
        window.clearInterval(timer);
      }
    };

    const timer = window.setInterval(fetchOrder, POLL_INTERVAL_MS);
    fetchOrder();

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [orderId]);

  return { order, error };
}
