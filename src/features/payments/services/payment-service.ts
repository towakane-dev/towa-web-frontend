import { api } from "@/lib/api";
import type { Payment } from "../types";

export const paymentService = {
  create: (orderId: string) =>
    api<Payment>("payments", {
      method: "POST",
      body: { orderId },
      headers: { "idempotency-key": crypto.randomUUID() },
    }),
};
