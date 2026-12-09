import { createSlice } from '@reduxjs/toolkit';
import { CART_STORAGE_KEY } from './cartSlice';
import { AUTH_STORAGE_KEY } from './authSlice';
import { ORDERS_STORAGE_KEY } from './ordersSlice';

const PREFS_STORAGE_KEY = 'a12_store_preferences_v1';

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState: {
    logs: []
  },
  reducers: {
    recordActionLog(state, action) {
      state.logs.unshift(action.payload);
      if (state.logs.length > 40) {
        state.logs.length = 40;
      }
    },
    clearActionLogs(state) {
      state.logs = [];
    }
  }
});

export const { recordActionLog, clearActionLogs } = analyticsSlice.actions;
export const analyticsReducer = analyticsSlice.reducer;
export const selectActionLogs = (state) => state.analytics.logs;

/**
 * Custom Redux middleware that:
 * 1. Logs/tracks dispatched actions for the Redux Middleware Inspector.
 * 2. Persists cart, auth session, order history, and product preferences to localStorage.
 */
export const createAnalyticsAndPersistenceMiddleware = () => {
  return (storeApi) => (next) => (action) => {
    const result = next(action);

    // Avoid infinite recursion when recording our own analytics log
    if (action?.type && !action.type.startsWith('analytics/')) {
      storeApi.dispatch(
        recordActionLog({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          type: action.type,
          timestamp: new Date().toLocaleTimeString(),
          summary:
            action.type.endsWith('/rejected')
              ? String(action.payload || action.error?.message || 'Rejected')
              : action.type.endsWith('/fulfilled')
              ? 'Async thunk fulfilled'
              : action.type.endsWith('/pending')
              ? 'Async thunk started'
              : 'State updated'
        })
      );
    }

    // Persist relevant state slices to localStorage
    try {
      const state = storeApi.getState();
      if (action.type?.startsWith('cart/') || action.type === 'orders/placeOrder/fulfilled') {
        localStorage.setItem(
          CART_STORAGE_KEY,
          JSON.stringify({
            items: state.cart.items,
            couponCode: state.cart.couponCode
          })
        );
      }

      if (action.type?.startsWith('auth/')) {
        if (state.auth.user && state.auth.token) {
          localStorage.setItem(
            AUTH_STORAGE_KEY,
            JSON.stringify({ user: state.auth.user, token: state.auth.token })
          );
        } else {
          localStorage.removeItem(AUTH_STORAGE_KEY);
        }
      }

      if (action.type?.startsWith('orders/')) {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(state.orders.history));
      }

      if (
        action.type === 'products/setSelectedCategory' ||
        action.type === 'products/setSortBy' ||
        action.type === 'products/resetFilters'
      ) {
        localStorage.setItem(
          PREFS_STORAGE_KEY,
          JSON.stringify({
            selectedCategory: state.products.selectedCategory,
            sortBy: state.products.sortBy
          })
        );
      }
    } catch {
      // Ignore storage errors in restricted environments
    }

    return result;
  };
};
