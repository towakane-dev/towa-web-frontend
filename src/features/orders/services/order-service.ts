import { api } from "@/lib/api";
import type { Order } from "../types";

export const orderService = {
  create: (showtimeId: string, seatIds: string[]) =>
    api<Order>("order", {
      method: "POST",
      body: { showtimeId, seatIds },
    }),

  getById: (orderId: string) => api<Order>(`order/${orderId}`),

  getMyOrders: () => api<Order[]>("order/my"),
};
