import axiosInstance from './axiosInstance';
import type {
  CreateActivityRequest,
  UpdateActivityRequest,
  ApiActivity,
  ActivitiesListResponse,
  ActivitiesListParams,
  CompleteActivityRequest,
} from './types';

/**
 * Activities API Service
 * Based on Postman Collection: Tenant CRM APIs > Activities
 */

export const activitiesApi = {
  /**
   * POST /tenant/activities
   * Create a new activity
   */
  create: async (data: CreateActivityRequest): Promise<ApiActivity> => {
    const response = await axiosInstance.post<ApiActivity>('/tenant/activities', data);
    return response.data;
  },

  /**
   * GET /tenant/activities
   * Get all activities with pagination and filters
   */
  getAll: async (params?: ActivitiesListParams): Promise<ActivitiesListResponse> => {
    const response = await axiosInstance.get<ActivitiesListResponse>('/tenant/activities', {
      params,
    });
    return response.data;
  },

  /**
   * GET /tenant/activities/upcoming
   * Get activities due in the next 7 days
   */
  getUpcoming: async (): Promise<ApiActivity[]> => {
    const response = await axiosInstance.get<ApiActivity[]>('/tenant/activities/upcoming');
    return response.data;
  },

  /**
   * GET /tenant/activities/:id
   * Get activity by ID
   */
  getById: async (id: string): Promise<ApiActivity> => {
    const response = await axiosInstance.get<ApiActivity>(`/tenant/activities/${id}`);
    return response.data;
  },

  /**
   * PUT /tenant/activities/:id
   * Update activity
   */
  update: async (id: string, data: UpdateActivityRequest): Promise<ApiActivity> => {
    const response = await axiosInstance.put<ApiActivity>(`/tenant/activities/${id}`, data);
    return response.data;
  },

  /**
   * POST /tenant/activities/:id/complete
   * Mark activity as completed
   */
  complete: async (id: string, data?: CompleteActivityRequest): Promise<ApiActivity> => {
    const response = await axiosInstance.post<ApiActivity>(
      `/tenant/activities/${id}/complete`,
      data
    );
    return response.data;
  },

  /**
   * DELETE /tenant/activities/:id
   * Delete activity
   */
  delete: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/tenant/activities/${id}`);
  },
};
