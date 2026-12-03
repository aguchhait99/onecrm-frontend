import axiosInstance from './axiosInstance';
import type {
  CreateAutomationRequest,
  UpdateAutomationRequest,
  ApiAutomation,
  AutomationsListResponse,
  AutomationExecutionsResponse,
} from './types';

/**
 * Automations API Service
 * Based on Postman Collection: Tenant CRM APIs > Automations
 */

export const automationsApi = {
  /**
   * POST /tenant/automations
   * Create a new automation rule
   */
  create: async (data: CreateAutomationRequest): Promise<ApiAutomation> => {
    const response = await axiosInstance.post<ApiAutomation>('/tenant/automations', data);
    return response.data;
  },

  /**
   * GET /tenant/automations
   * Get all automation rules with pagination
   */
  getAll: async (params?: { page?: number; limit?: number; isActive?: boolean }): Promise<AutomationsListResponse> => {
    const response = await axiosInstance.get<AutomationsListResponse>('/tenant/automations', {
      params,
    });
    return response.data;
  },

  /**
   * GET /tenant/automations/:id
   * Get automation rule by ID
   */
  getById: async (id: string): Promise<ApiAutomation> => {
    const response = await axiosInstance.get<ApiAutomation>(`/tenant/automations/${id}`);
    return response.data;
  },

  /**
   * PUT /tenant/automations/:id
   * Update automation rule
   */
  update: async (id: string, data: UpdateAutomationRequest): Promise<ApiAutomation> => {
    const response = await axiosInstance.put<ApiAutomation>(`/tenant/automations/${id}`, data);
    return response.data;
  },

  /**
   * DELETE /tenant/automations/:id
   * Delete automation rule
   */
  delete: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/tenant/automations/${id}`);
  },

  /**
   * GET /tenant/automations/executions
   * Get automation execution history
   */
  getExecutions: async (params?: {
    page?: number;
    limit?: number;
    status?: 'SUCCESS' | 'FAILED';
  }): Promise<AutomationExecutionsResponse> => {
    const response = await axiosInstance.get<AutomationExecutionsResponse>(
      '/tenant/automations/executions',
      { params }
    );
    return response.data;
  },
};
