import { api } from "@/lib/api";
import type { NotificationItem, NotificationListResponse } from "../types";

export const notificationService = {
  getMyNotifications: () => api<NotificationListResponse>("/notifications"),
  markAsRead: (id: string) =>
    api<NotificationItem>(`/notifications/${id}/read`, { method: "PATCH" }),
  markAllAsRead: () =>
    api<{ count: number }>("/notifications/read-all", { method: "PATCH" }),
};
