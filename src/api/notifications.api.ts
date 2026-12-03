import axiosInstance from './axiosInstance';
import type {
  NotificationsListResponse,
  UnreadCountResponse,
} from './types';

/**
 * Notifications API Service
 * Based on Postman Collection: Tenant CRM APIs > Notifications
 */

export const notificationsApi = {
  /**
   * GET /tenant/notifications
   * Get all notifications with pagination
   */
  getAll: async (params?: {
    page?: number;
    limit?: number;
    isRead?: boolean;
  }): Promise<NotificationsListResponse> => {
    const response = await axiosInstance.get<NotificationsListResponse>('/tenant/notifications', {
      params,
    });
    return response.data;
  },

  /**
   * GET /tenant/notifications/unread-count
   * Get count of unread notifications
   */
  getUnreadCount: async (): Promise<number> => {
    const response = await axiosInstance.get<UnreadCountResponse>(
      '/tenant/notifications/unread-count'
    );
    return response.data.count;
  },

  /**
   * PUT /tenant/notifications/:id/read
   * Mark notification as read
   */
  markAsRead: async (id: string): Promise<void> => {
    await axiosInstance.put(`/tenant/notifications/${id}/read`);
  },

  /**
   * PUT /tenant/notifications/read-all
   * Mark all notifications as read
   */
  markAllAsRead: async (): Promise<void> => {
    await axiosInstance.put('/tenant/notifications/read-all');
  },
};
