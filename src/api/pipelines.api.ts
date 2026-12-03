import axiosInstance from './axiosInstance';
import type {
  CreatePipelineRequest,
  PipelineApi,
  CreateStageRequest,
  PipelineStageApi,
  KanbanBoardResponse,
  ReorderStagesRequest,
  ApiResponse,
} from './types';

/**
 * Pipelines & Kanban API Service
 * Based on Postman Collection: Tenant CRM APIs > Pipelines & Kanban
 */

export const pipelinesApi = {
  /**
   * POST /tenant/pipelines
   * Create a new pipeline
   */
  create: async (data: CreatePipelineRequest): Promise<PipelineApi> => {
    const response = await axiosInstance.post<PipelineApi>('/tenant/pipelines', data);
    return response.data;
  },

  /**
   * GET /tenant/pipelines
   * Get all pipelines
   */
  getAll: async (): Promise<ApiResponse<PipelineApi[]>> => {
    const response = await axiosInstance.get<ApiResponse<PipelineApi[]>>('/tenant/pipelines');
    return response.data;
  },

  /**
   * GET /tenant/pipelines/:id/board
   * Get Kanban board with all stages and leads
   */
  getKanbanBoard: async (pipelineId: string): Promise<KanbanBoardResponse> => {
    const response = await axiosInstance.get<KanbanBoardResponse>(
      `/tenant/pipelines/${pipelineId}/board`
    );
    return response.data;
  },

  /**
   * POST /tenant/pipelines/:id/stages
   * Create a new stage in pipeline
   */
  createStage: async (pipelineId: string, data: CreateStageRequest): Promise<PipelineStageApi> => {
    const response = await axiosInstance.post<PipelineStageApi>(
      `/tenant/pipelines/${pipelineId}/stages`,
      data
    );
    return response.data;
  },

  /**
   * GET /tenant/pipelines/:id/stages
   * Get all stages for a pipeline
   */
  getStages: async (pipelineId: string): Promise<ApiResponse<PipelineStageApi[]>> => {
    const response = await axiosInstance.get<ApiResponse<PipelineStageApi[]>>(
      `/tenant/pipelines/${pipelineId}/stages`
    );
    return response.data;
  },

  /**
   * PUT /tenant/pipelines/stages/reorder
   * Update stage order
   */
  reorderStages: async (data: ReorderStagesRequest): Promise<void> => {
    await axiosInstance.put('/tenant/pipelines/stages/reorder', data);
  },
};
