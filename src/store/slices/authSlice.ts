import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { AuthState, User } from '../../types';
import { authApi, type LoginRequest, type SignupRequest, type ApiUser, type UpdateProfileRequest } from '../../api';

// Helper to convert ApiUser to User
const mapApiUserToUser = (apiUser: ApiUser): User => ({
  _id: apiUser._id,
  id: apiUser._id,
  name: `${apiUser.name.first} ${apiUser.name.last}`,
  email: apiUser.email,
  avatar: undefined,
  role: apiUser.role,
});

const initialState: AuthState = {
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  isVerifying: false,
  loading: false,
  error: undefined,
};

// Async thunks
export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials: LoginRequest, { rejectWithValue }) => {
    try {
      const response = await authApi.login(credentials);
      console.log('Login response:', response);
      const user = mapApiUserToUser(response.user);
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('token', response.tokens.accessToken);
      return { user, token: response.tokens.accessToken };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Login failed');
    }
  }
);

export const signupUser = createAsyncThunk(
  'auth/signup',
  async (data: SignupRequest, { rejectWithValue }) => {
    try {
      const response = await authApi.signup(data);
      const user = mapApiUserToUser(response.user);
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('token', response.token);
      return { user, token: response.token };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Signup failed');
    }
  }
);

export const fetchProfile = createAsyncThunk(
  'auth/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      const apiUser = await authApi.getProfile();
      const user = mapApiUserToUser(apiUser);
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch profile');
    }
  }
);

export const updateUserProfile = createAsyncThunk(
  'auth/updateProfile',
  async (data: UpdateProfileRequest, { rejectWithValue }) => {
    try {
      const apiUser = await authApi.updateProfile(data);
      const user = mapApiUserToUser(apiUser);
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to update profile');
    }
  }
);

/**
 * Verify the current session by calling GET /auth/me.
 * - If the token is still valid  → refreshes user data in Redux.
 * - If the token is expired (401) → the axios interceptor clears localStorage
 *   and dispatches a window event that ProtectedRoute listens to for redirect.
 */
export const verifySession = createAsyncThunk(
  'auth/verifySession',
  async (_, { rejectWithValue }) => {
    try {
      const apiUser = await authApi.getMe();
      const user = mapApiUserToUser(apiUser.user);
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Session expired');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isVerifying = false;
      state.error = undefined;
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    },
    clearError: (state) => {
      state.error = undefined;
    },
  },
  extraReducers: (builder) => {
    // Login
    builder.addCase(loginUser.pending, (state) => {
      state.loading = true;
      state.error = undefined;
    });
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = undefined;
    });
    builder.addCase(loginUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Signup
    builder.addCase(signupUser.pending, (state) => {
      state.loading = true;
      state.error = undefined;
    });
    builder.addCase(signupUser.fulfilled, (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = undefined;
    });
    builder.addCase(signupUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Fetch Profile
    builder.addCase(fetchProfile.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchProfile.fulfilled, (state, action) => {
      state.user = action.payload;
      state.loading = false;
    });
    builder.addCase(fetchProfile.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Update Profile
    builder.addCase(updateUserProfile.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(updateUserProfile.fulfilled, (state, action) => {
      state.user = action.payload;
      state.loading = false;
    });
    builder.addCase(updateUserProfile.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Verify Session (/auth/me)
    builder.addCase(verifySession.pending, (state) => {
      state.isVerifying = true;
    });
    builder.addCase(verifySession.fulfilled, (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.isVerifying = false;
    });
    builder.addCase(verifySession.rejected, (state) => {
      // Token is invalid / expired — clear everything
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isVerifying = false;
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
