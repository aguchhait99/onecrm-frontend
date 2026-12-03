import axiosInstance from './axiosInstance';
import type {
  CreateDealRequest,
  UpdateDealRequest,
  ApiDeal,
  DealsListResponse,
  DealsListParams,
  AddProductToDealRequest,
} from './types';

/**
 * Deals API Service
 * Based on Postman Collection: Tenant CRM APIs > Deals
 */

export const dealsApi = {
  /**
   * POST /tenant/deals
   * Create a new deal
   */
  create: async (data: CreateDealRequest): Promise<ApiDeal> => {
    const response = await axiosInstance.post<ApiDeal>('/tenant/deals', data);
    return response.data;
  },

  /**
   * GET /tenant/deals
   * Get all deals with pagination and filters
   */
  getAll: async (params?: DealsListParams): Promise<DealsListResponse> => {
    const response = await axiosInstance.get<DealsListResponse>('/tenant/deals', { params });
    return response.data;
  },

  /**
   * GET /tenant/deals/:id
   * Get deal by ID
   */
  getById: async (id: string): Promise<ApiDeal> => {
    const response = await axiosInstance.get<ApiDeal>(`/tenant/deals/${id}`);
    return response.data;
  },

  /**
   * PUT /tenant/deals/:id
   * Update deal
   */
  update: async (id: string, data: UpdateDealRequest): Promise<ApiDeal> => {
    const response = await axiosInstance.put<ApiDeal>(`/tenant/deals/${id}`, data);
    return response.data;
  },

  /**
   * DELETE /tenant/deals/:id
   * Delete deal
   */
  delete: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/tenant/deals/${id}`);
  },

  /**
   * POST /tenant/deals/:id/products
   * Add product to deal
   */
  addProduct: async (dealId: string, data: AddProductToDealRequest): Promise<void> => {
    await axiosInstance.post(`/tenant/deals/${dealId}/products`, data);
  },
};
