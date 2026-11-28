"use client";

import { useEffect, useState } from "react";
import { ApiError } from "@/lib/api";
import { orderService } from "../services/order-service";
import type { Order } from "../types";

export function useMyOrders() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    orderService
      .getMyOrders()
      .then((data) => {
        if (active) setOrders(data);
      })
      .catch((cause) => {
        if (!active) return;
        setError(
          cause instanceof ApiError
            ? cause.message
            : "Pesanan tidak dapat dimuat. Silakan coba lagi.",
        );
      });

    return () => {
      active = false;
    };
  }, []);

  return { orders, error };
}
