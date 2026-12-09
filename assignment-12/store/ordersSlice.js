import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { clearCart } from './cartSlice';

export const ORDERS_STORAGE_KEY = 'a12_redux_orders_v1';

function loadOrdersFromStorage() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore storage read errors
  }
  return [];
}

export const placeOrder = createAsyncThunk(
  'orders/placeOrder',
  async ({ shipping, items, totals, userEmail }, { dispatch, rejectWithValue }) => {
    await new Promise((resolve) => setTimeout(resolve, 550));
    if (!items || items.length === 0) {
      return rejectWithValue('Your cart is empty. Add items before checking out.');
    }

    const order = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      userEmail: userEmail || shipping.email,
      shipping,
      items,
      totals,
      status: 'Confirmed'
    };

    dispatch(clearCart());
    return order;
  }
);

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    history: loadOrdersFromStorage(),
    latestOrder: null,
    status: 'idle',
    error: null
  },
  reducers: {
    clearLatestOrder(state) {
      state.latestOrder = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.latestOrder = action.payload;
        state.history.unshift(action.payload);
        state.error = null;
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Checkout failed.';
      });
  }
});

export const { clearLatestOrder } = ordersSlice.actions;
export default ordersSlice.reducer;

export const selectOrdersHistory = (state) => state.orders.history;
export const selectLatestOrder = (state) => state.orders.latestOrder;
export const selectCheckoutStatus = (state) => ({
  status: state.orders.status,
  error: state.orders.error
});
