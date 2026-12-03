import axiosInstance from "./axiosInstance";
import { ENDPOINTS } from "./endpoints";
import {
  type Team,
  type CreateRoleRequest,
  type RolePermission,
  type ApiResponse,
} from "./types";

export const roleApi = {
  create: async (data: CreateRoleRequest): Promise<RolePermission> => {
    const response = await axiosInstance.post<RolePermission>(
      ENDPOINTS.ROLE,
      data,
    );
    return response.data;
  },
  getAll: async (): Promise<RolePermission[]> => {
    const response = await axiosInstance.get<ApiResponse<RolePermission[]>>(
      ENDPOINTS.ROLE,
    );
    return response.data.data;
  },
  update: async (
    roleId: string,
    data: Partial<CreateRoleRequest>,
  ): Promise<RolePermission> => {
    const response = await axiosInstance.put<RolePermission>(
      `${ENDPOINTS.ROLE}/${roleId}`,
      data,
    );
    return response.data;
  },

  delete: async (roleId: string): Promise<void> => {
    await axiosInstance.delete(`${ENDPOINTS.ROLE}/${roleId}`);
  },
};
