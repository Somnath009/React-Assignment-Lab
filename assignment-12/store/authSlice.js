import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const AUTH_STORAGE_KEY = 'a12_redux_auth_v1';

function loadAuthFromStorage() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.user && parsed?.token) {
        return { user: parsed.user, token: parsed.token };
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return { user: null, token: null };
}

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password, name }, { rejectWithValue }) => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    const cleanEmail = String(email || '').trim();
    const cleanPassword = String(password || '').trim();

    if (!cleanEmail.includes('@')) {
      return rejectWithValue('Please enter a valid email address.');
    }
    if (cleanPassword.length < 4) {
      return rejectWithValue('Password must be at least 4 characters.');
    }

    const displayName =
      String(name || '').trim() ||
      cleanEmail.split('@')[0].replace(/[._-]/g, ' ');

    const payload = {
      user: {
        name: displayName,
        email: cleanEmail,
        role: 'Customer'
      },
      token: `rtk_jwt_${btoa(cleanEmail).replace(/=/g, '')}_${Date.now()}`
    };

    return payload;
  }
);

const persisted = loadAuthFromStorage();

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: persisted.user,
    token: persisted.token,
    status: 'idle',
    error: null
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.status = 'idle';
      state.error = null;
    },
    clearAuthError(state) {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Authentication failed.';
      });
  }
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;

export const selectAuth = (state) => state.auth;
export const selectIsAuthenticated = (state) => Boolean(state.auth.user && state.auth.token);
