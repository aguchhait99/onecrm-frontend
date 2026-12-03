import axiosInstance from "./axiosInstance";
import { ENDPOINTS } from "./endpoints";
import type { Team, CreateTeamRequest } from "./types";

export const teamsApi = {
  create: async (data: CreateTeamRequest): Promise<Team> => {
    const response = await axiosInstance.post<Team>(ENDPOINTS.TEAM, data);
    return response.data;
  },
};
