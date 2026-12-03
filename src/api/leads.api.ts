import axiosInstance from './axiosInstance';
import type {
  CreateLeadRequest,
  UpdateLeadRequest,
  ApiLead,
  LeadsListResponse,
  LeadsListParams,
} from './types';

/**
 * Leads API Service
 * Based on Postman Collection: Tenant CRM APIs > Leads
 */

export const leadsApi = {
  /**
   * POST /tenant/leads
   * Create a new lead
   */
  create: async (data: CreateLeadRequest): Promise<ApiLead> => {
    const response = await axiosInstance.post<{ success: boolean; data: ApiLead }>('/tenant/leads', data);
    return response.data.data;
  },

  /**
   * GET /tenant/leads
   * Get all leads with pagination and filters
   */
  getAll: async (params?: LeadsListParams): Promise<LeadsListResponse> => {
    const response = await axiosInstance.get<LeadsListResponse>('/tenant/leads', { params });
    return response.data;
  },

  /**
   * GET /tenant/leads/:id
   * Get lead by ID
   */
  getById: async (id: string): Promise<ApiLead> => {
    const response = await axiosInstance.get<{ success: boolean; data: ApiLead }>(`/tenant/leads/${id}`);
    return response.data.data;
  },

  /**
   * PUT /tenant/leads/:id
   * Update lead
   */
  update: async (id: string, data: UpdateLeadRequest): Promise<ApiLead> => {
    const response = await axiosInstance.put<{ success: boolean; data: ApiLead }>(`/tenant/leads/${id}`, data);
    return response.data.data;
  },

  /**
   * DELETE /tenant/leads/:id
   * Delete lead
   */
  delete: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/tenant/leads/${id}`);
  },
};
