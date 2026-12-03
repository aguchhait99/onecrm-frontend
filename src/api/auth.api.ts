import axiosInstance from './axiosInstance';
import { ENDPOINTS } from './endpoints';
import type {
  SignupRequest,
  SignupResponse,
  LoginRequest,
  LoginResponse,
  ApiUser,
  UpdateProfileRequest,
  ApiResponse,
  GetMe,
} from './types';

/**
 * Authentication API Service
 * Based on Postman Collection: Tenant CRM APIs > Auth
 */

export const authApi = {
  /**
   * POST /tenant/auth/signup
   * Create new organization and owner account
   */
  signup: async (data: SignupRequest): Promise<SignupResponse> => {
    const response = await axiosInstance.post<SignupResponse>('/tenant/auth/signup', data);
    return response.data;
  },

  /**
   * POST /tenant/auth/login
   * Authenticate user and get access token
   */
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await axiosInstance.post<ApiResponse<LoginResponse>>(ENDPOINTS.LOGIN, data);
    return response.data.data;
  },

  /**
   * GET /tenant/auth/profile
   * Get current user profile
   */
  getProfile: async (): Promise<ApiUser> => {
    const response = await axiosInstance.get<ApiUser>('/tenant/auth/profile');
    return response.data;
  },

  /**
   * PUT /tenant/auth/profile
   * Update current user profile
   */
  updateProfile: async (data: UpdateProfileRequest): Promise<ApiUser> => {
    const response = await axiosInstance.put<ApiUser>('/tenant/auth/profile', data);
    return response.data;
  },

  /**
   * GET /auth/me
   * Verify the current session token is still valid and get user info.
   * Returns the authenticated user or throws 401 if the token is expired.
   */
  getMe: async (): Promise<GetMe> => {
    const response = await axiosInstance.get<ApiResponse<GetMe>>(ENDPOINTS.ME);
    // Support both `{ data: user }` and bare `user` response shapes
    return (response.data as any).data ?? response.data;
  },
};
