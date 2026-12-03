import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Deal } from '../../types';
import { dealsApi, type CreateDealRequest, type UpdateDealRequest, type ApiDeal, type DealsListParams } from '../../api';

interface DealsState {
  items: Deal[];
  loading: boolean;
  error: string | undefined;
  selectedDeal: Deal | null;
  total: number;
  page: number;
  limit: number;
}

const initialState: DealsState = {
  items: [],
  loading: false,
  error: undefined,
  selectedDeal: null,
  total: 0,
  page: 1,
  limit: 20,
};

// Helper to convert ApiDeal to Deal
const mapApiDealToDeal = (apiDeal: ApiDeal): Deal => ({
  id: apiDeal.id,
  title: apiDeal.name,
  value: apiDeal.value,
  stage: apiDeal.status.toLowerCase() === 'won' ? 'closed-won' : 
         apiDeal.status.toLowerCase() === 'lost' ? 'closed-lost' : 'negotiation' as Deal['stage'],
  company: apiDeal.company || '',
  contact: apiDeal.contactName || '',
  probability: apiDeal.probability || apiDeal.stage?.probability || 50,
  closeDate: apiDeal.expectedCloseDate || apiDeal.actualCloseDate || new Date().toISOString(),
  assignedTo: apiDeal.assignedTo ? `${apiDeal.assignedTo.firstName} ${apiDeal.assignedTo.lastName}` : '',
  createdAt: apiDeal.createdAt,
});

// Async thunks
export const fetchDeals = createAsyncThunk(
  'deals/fetchDeals',
  async (params: DealsListParams | undefined, { rejectWithValue }) => {
    try {
      const response = await dealsApi.getAll(params);
      return {
        deals: response.deals.map(mapApiDealToDeal),
        total: response.total,
        page: response.page,
        limit: response.limit,
      };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch deals');
    }
  }
);

export const createDeal = createAsyncThunk(
  'deals/createDeal',
  async (data: CreateDealRequest, { rejectWithValue }) => {
    try {
      const apiDeal = await dealsApi.create(data);
      return mapApiDealToDeal(apiDeal);
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to create deal');
    }
  }
);

export const updateDealById = createAsyncThunk(
  'deals/updateDeal',
  async ({ id, data }: { id: string; data: UpdateDealRequest }, { rejectWithValue }) => {
    try {
      const apiDeal = await dealsApi.update(id, data);
      return mapApiDealToDeal(apiDeal);
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to update deal');
    }
  }
);

export const deleteDealById = createAsyncThunk(
  'deals/deleteDeal',
  async (id: string, { rejectWithValue }) => {
    try {
      await dealsApi.delete(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to delete deal');
    }
  }
);

export const fetchDealById = createAsyncThunk(
  'deals/fetchDealById',
  async (id: string, { rejectWithValue }) => {
    try {
      const apiDeal = await dealsApi.getById(id);
      return mapApiDealToDeal(apiDeal);
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch deal');
    }
  }
);

const dealsSlice = createSlice({
  name: 'deals',
  initialState,
  reducers: {
    setSelectedDeal: (state, action) => {
      state.selectedDeal = action.payload;
    },
    clearError: (state) => {
      state.error = undefined;
    },
  },
  extraReducers: (builder) => {
    // Fetch Deals
    builder.addCase(fetchDeals.pending, (state) => {
      state.loading = true;
      state.error = undefined;
    });
    builder.addCase(fetchDeals.fulfilled, (state, action) => {
      state.items = action.payload.deals;
      state.total = action.payload.total;
      state.page = action.payload.page;
      state.limit = action.payload.limit;
      state.loading = false;
    });
    builder.addCase(fetchDeals.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Create Deal
    builder.addCase(createDeal.pending, (state) => {
      state.loading = true;
      state.error = undefined;
    });
    builder.addCase(createDeal.fulfilled, (state, action) => {
      state.items.unshift(action.payload);
      state.total += 1;
      state.loading = false;
    });
    builder.addCase(createDeal.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Update Deal
    builder.addCase(updateDealById.pending, (state) => {
      state.loading = true;
      state.error = undefined;
    });
    builder.addCase(updateDealById.fulfilled, (state, action) => {
      const index = state.items.findIndex(d => d.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
      if (state.selectedDeal?.id === action.payload.id) {
        state.selectedDeal = action.payload;
      }
      state.loading = false;
    });
    builder.addCase(updateDealById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Delete Deal
    builder.addCase(deleteDealById.pending, (state) => {
      state.loading = true;
      state.error = undefined;
    });
    builder.addCase(deleteDealById.fulfilled, (state, action) => {
      state.items = state.items.filter(d => d.id !== action.payload);
      state.total -= 1;
      if (state.selectedDeal?.id === action.payload) {
        state.selectedDeal = null;
      }
      state.loading = false;
    });
    builder.addCase(deleteDealById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Fetch Deal By ID
    builder.addCase(fetchDealById.fulfilled, (state, action) => {
      state.selectedDeal = action.payload;
    });
  },
});

export const { setSelectedDeal, clearError } = dealsSlice.actions;
export default dealsSlice.reducer;
