import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { Lead, PipelineStage } from '../../types';
import { leadsApi, type CreateLeadRequest, type UpdateLeadRequest, type ApiLead, type LeadsListParams } from '../../api';

interface LeadsState {
  items: Lead[];
  loading: boolean;
  error: string | undefined;
  selectedLead: Lead | null;
  total: number;
  page: number;
  limit: number;
}

const initialState: LeadsState = {
  items: [],
  loading: false,
  error: undefined,
  selectedLead: null,
  total: 0,
  page: 1,
  limit: 20,
};

// Helper to convert ApiLead to Lead
const mapApiLeadToLead = (apiLead: ApiLead): Lead => ({
  id: apiLead._id,
  name: `${apiLead.firstName} ${apiLead.lastName}`,
  email: apiLead.email,
  phone: apiLead.phone || '',
  company: apiLead.company || '',
  status: apiLead.status.toLowerCase() as Lead['status'],
  value: apiLead.value || 0,
  assignedTo: apiLead.assignedToId ? `${apiLead.assignedToId.firstName} ${apiLead.assignedToId.lastName}` : '',
  createdAt: apiLead.createdAt,
  source: apiLead.source || '',
  pipelineStage: (apiLead.stage?.name || 'Open') as PipelineStage,
  // Keep API fields for editing
  pipelineId: apiLead.pipelineId,
  stageId: apiLead.stageId,
  assignedToId: apiLead.assignedToId?._id,
});

// Async thunks
export const fetchLeads = createAsyncThunk(
  'leads/fetchLeads',
  async (params: LeadsListParams | undefined, { rejectWithValue }) => {
    try {
      const response = await leadsApi.getAll(params);
      return {
        leads: response.data.map(mapApiLeadToLead),
        total: response.pagination.total,
        page: response.pagination.page,
        limit: response.pagination.limit,
      };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch leads');
    }
  }
);

export const createLead = createAsyncThunk(
  'leads/createLead',
  async (data: CreateLeadRequest, { rejectWithValue }) => {
    try {
      const apiLead = await leadsApi.create(data);
      return mapApiLeadToLead(apiLead);
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to create lead');
    }
  }
);

export const updateLeadById = createAsyncThunk(
  'leads/updateLead',
  async ({ id, data }: { id: string; data: UpdateLeadRequest }, { rejectWithValue }) => {
    try {
      const apiLead = await leadsApi.update(id, data);
      return mapApiLeadToLead(apiLead);
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to update lead');
    }
  }
);

export const deleteLeadById = createAsyncThunk(
  'leads/deleteLead',
  async (id: string, { rejectWithValue }) => {
    try {
      await leadsApi.delete(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to delete lead');
    }
  }
);

export const fetchLeadById = createAsyncThunk(
  'leads/fetchLeadById',
  async (id: string, { rejectWithValue }) => {
    try {
      const apiLead = await leadsApi.getById(id);
      return mapApiLeadToLead(apiLead);
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch lead');
    }
  }
);

const leadsSlice = createSlice({
  name: 'leads',
  initialState,
  reducers: {
    setSelectedLead: (state, action: PayloadAction<Lead | null>) => {
      state.selectedLead = action.payload;
    },
    clearError: (state) => {
      state.error = undefined;
    },
    // Optimistically update lead pipeline stage
    updateLeadPipelineStage: (state, action: PayloadAction<{ leadId: string; stage: PipelineStage }>) => {
      const lead = state.items.find(l => l.id === action.payload.leadId);
      if (lead) {
        lead.pipelineStage = action.payload.stage;
      }
    },
  },
  extraReducers: (builder) => {
    // Fetch Leads
    builder.addCase(fetchLeads.pending, (state) => {
      state.loading = true;
      state.error = undefined;
    });
    builder.addCase(fetchLeads.fulfilled, (state, action) => {
      state.items = action.payload.leads;
      state.total = action.payload.total;
      state.page = action.payload.page;
      state.limit = action.payload.limit;
      state.loading = false;
    });
    builder.addCase(fetchLeads.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Create Lead
    builder.addCase(createLead.pending, (state) => {
      state.loading = true;
      state.error = undefined;
    });
    builder.addCase(createLead.fulfilled, (state, action) => {
      state.items.unshift(action.payload);
      state.total += 1;
      state.loading = false;
    });
    builder.addCase(createLead.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Update Lead
    builder.addCase(updateLeadById.pending, (state) => {
      state.loading = true;
      state.error = undefined;
    });
    builder.addCase(updateLeadById.fulfilled, (state, action) => {
      const index = state.items.findIndex(l => l.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
      if (state.selectedLead?.id === action.payload.id) {
        state.selectedLead = action.payload;
      }
      state.loading = false;
    });
    builder.addCase(updateLeadById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Delete Lead
    builder.addCase(deleteLeadById.pending, (state) => {
      state.loading = true;
      state.error = undefined;
    });
    builder.addCase(deleteLeadById.fulfilled, (state, action) => {
      state.items = state.items.filter(l => l.id !== action.payload);
      state.total -= 1;
      if (state.selectedLead?.id === action.payload) {
        state.selectedLead = null;
      }
      state.loading = false;
    });
    builder.addCase(deleteLeadById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Fetch Lead By ID
    builder.addCase(fetchLeadById.fulfilled, (state, action) => {
      state.selectedLead = action.payload;
    });
  },
});

export const { 
  setSelectedLead,
  clearError,
  updateLeadPipelineStage,
} = leadsSlice.actions;
export default leadsSlice.reducer;
