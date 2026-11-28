import { api } from "@/lib/api";
import type { SeatMap } from "../types";

export const seatService = {
  getMap: (showtimeId: string) => api<SeatMap>(`/showtimes/${showtimeId}/seats`),
};
