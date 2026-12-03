import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Task } from '../../types';
import { activitiesApi, type CreateActivityRequest, type UpdateActivityRequest, type ApiActivity, type ActivitiesListParams } from '../../api';

interface TasksState {
  items: Task[];
  loading: boolean;
  error: string | undefined;
  total: number;
  page: number;
  limit: number;
}

const initialState: TasksState = {
  items: [],
  loading: false,
  error: undefined,
  total: 0,
  page: 1,
  limit: 20,
};

// Helper to convert ApiActivity to Task
const mapApiActivityToTask = (apiActivity: ApiActivity): Task => ({
  id: apiActivity.id,
  title: apiActivity.subject,
  description: apiActivity.description || '',
  status: apiActivity.status === 'COMPLETED' ? 'done' : 
          apiActivity.status === 'CANCELLED' ? 'done' : 'todo',
  priority: apiActivity.priority.toLowerCase() as Task['priority'],
  dueDate: apiActivity.dueAt || new Date().toISOString(),
  assignedTo: apiActivity.assignedTo ? `${apiActivity.assignedTo.firstName} ${apiActivity.assignedTo.lastName}` : '',
  relatedTo: apiActivity.leadId ? { type: 'lead' as const, id: apiActivity.leadId } : 
             apiActivity.dealId ? { type: 'deal' as const, id: apiActivity.dealId } : undefined,
  createdAt: apiActivity.createdAt,
});

// Async thunks
export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (params: ActivitiesListParams | undefined, { rejectWithValue }) => {
    try {
      const response = await activitiesApi.getAll(params);
      return {
        tasks: response.activities.map(mapApiActivityToTask),
        total: response.total,
        page: response.page,
        limit: response.limit,
      };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch tasks');
    }
  }
);

export const fetchUpcomingTasks = createAsyncThunk(
  'tasks/fetchUpcoming',
  async (_, { rejectWithValue }) => {
    try {
      const activities = await activitiesApi.getUpcoming();
      return activities.map(mapApiActivityToTask);
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch upcoming tasks');
    }
  }
);

export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (data: CreateActivityRequest, { rejectWithValue }) => {
    try {
      const apiActivity = await activitiesApi.create(data);
      return mapApiActivityToTask(apiActivity);
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to create task');
    }
  }
);

export const updateTaskById = createAsyncThunk(
  'tasks/updateTask',
  async ({ id, data }: { id: string; data: UpdateActivityRequest }, { rejectWithValue }) => {
    try {
      const apiActivity = await activitiesApi.update(id, data);
      return mapApiActivityToTask(apiActivity);
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to update task');
    }
  }
);

export const completeTask = createAsyncThunk(
  'tasks/completeTask',
  async ({ id, outcome }: { id: string; outcome?: string }, { rejectWithValue }) => {
    try {
      const apiActivity = await activitiesApi.complete(id, outcome ? { outcome } : undefined);
      return mapApiActivityToTask(apiActivity);
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to complete task');
    }
  }
);

export const deleteTaskById = createAsyncThunk(
  'tasks/deleteTask',
  async (id: string, { rejectWithValue }) => {
    try {
      await activitiesApi.delete(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to delete task');
    }
  }
);

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = undefined;
    },
  },
  extraReducers: (builder) => {
    // Fetch Tasks
    builder.addCase(fetchTasks.pending, (state) => {
      state.loading = true;
      state.error = undefined;
    });
    builder.addCase(fetchTasks.fulfilled, (state, action) => {
      state.items = action.payload.tasks;
      state.total = action.payload.total;
      state.page = action.payload.page;
      state.limit = action.payload.limit;
      state.loading = false;
    });
    builder.addCase(fetchTasks.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Fetch Upcoming Tasks
    builder.addCase(fetchUpcomingTasks.fulfilled, (state, action) => {
      state.items = action.payload;
      state.loading = false;
    });

    // Create Task
    builder.addCase(createTask.pending, (state) => {
      state.loading = true;
      state.error = undefined;
    });
    builder.addCase(createTask.fulfilled, (state, action) => {
      state.items.unshift(action.payload);
      state.total += 1;
      state.loading = false;
    });
    builder.addCase(createTask.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Update Task
    builder.addCase(updateTaskById.pending, (state) => {
      state.loading = true;
      state.error = undefined;
    });
    builder.addCase(updateTaskById.fulfilled, (state, action) => {
      const index = state.items.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
      state.loading = false;
    });
    builder.addCase(updateTaskById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Complete Task
    builder.addCase(completeTask.fulfilled, (state, action) => {
      const index = state.items.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    });

    // Delete Task
    builder.addCase(deleteTaskById.pending, (state) => {
      state.loading = true;
      state.error = undefined;
    });
    builder.addCase(deleteTaskById.fulfilled, (state, action) => {
      state.items = state.items.filter(t => t.id !== action.payload);
      state.total -= 1;
      state.loading = false;
    });
    builder.addCase(deleteTaskById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
  },
});

export const { clearError } = tasksSlice.actions;
export default tasksSlice.reducer;
