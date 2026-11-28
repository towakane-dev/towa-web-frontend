"use client";

import { useState } from "react";
import { ApiError } from "@/lib/api";
import { paymentService } from "../services/payment-service";
import type { Payment } from "../types";

export function usePayment() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createPayment = async (orderId: string): Promise<Payment | null> => {
    setIsProcessing(true);
    setError(null);

    try {
      return await paymentService.create(orderId);
    } catch (cause) {
      setError(
        cause instanceof ApiError
          ? cause.message
          : "Pembayaran gagal dibuat. Silakan coba lagi.",
      );
      return null;
    } finally {
      setIsProcessing(false);
    }
  };

  return { isProcessing, error, createPayment };
}
