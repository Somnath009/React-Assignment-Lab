import { createSlice, createSelector } from '@reduxjs/toolkit';

export const CART_STORAGE_KEY = 'a12_redux_cart_v1';

export const COUPONS = {
  REDUX10: 10,
  SAVE20: 20,
  VIP30: 30
};

export const TAX_RATE = 0.18;

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        items: Array.isArray(parsed.items) ? parsed.items : [],
        couponCode: typeof parsed.couponCode === 'string' ? parsed.couponCode : ''
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return { items: [], couponCode: '' };
}

const persistedCart = loadCartFromStorage();

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: persistedCart.items,
    couponCode: persistedCart.couponCode,
    couponError: null
  },
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const qtyToAdd = Number(product.quantity) || 1;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += qtyToAdd;
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: Number(product.price),
          image: product.image,
          category: product.category,
          quantity: qtyToAdd
        });
      }
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const target = state.items.find((item) => item.id === id);
      if (!target) return;
      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.id !== id);
      } else {
        target.quantity = quantity;
      }
    },
    removeFromCart(state, action) {
      const id = action.payload;
      state.items = state.items.filter((item) => item.id !== id);
    },
    applyCoupon(state, action) {
      const code = String(action.payload || '').trim().toUpperCase();
      if (!code) {
        state.couponCode = '';
        state.couponError = null;
        return;
      }
      if (COUPONS[code]) {
        state.couponCode = code;
        state.couponError = null;
      } else {
        state.couponError = `Invalid coupon "${code}". Try REDUX10, SAVE20, or VIP30.`;
      }
    },
    clearCoupon(state) {
      state.couponCode = '';
      state.couponError = null;
    },
    clearCart(state) {
      state.items = [];
      state.couponCode = '';
      state.couponError = null;
    }
  }
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  applyCoupon,
  clearCoupon,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;

// Base & Memoized Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCartCoupon = (state) => ({
  couponCode: state.cart.couponCode,
  couponError: state.cart.couponError
});

export const selectCartItemCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0)
);

export const selectCartTotals = createSelector(
  [selectCartItems, (state) => state.cart.couponCode],
  (items, couponCode) => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discountPercent = COUPONS[couponCode] || 0;
    const discountAmount = (subtotal * discountPercent) / 100;
    const taxableAmount = Math.max(0, subtotal - discountAmount);
    const taxAmount = taxableAmount * TAX_RATE;
    const finalPrice = taxableAmount + taxAmount;

    return {
      subtotal: Math.round(subtotal * 100) / 100,
      discountPercent,
      discountAmount: Math.round(discountAmount * 100) / 100,
      taxRatePercent: Math.round(TAX_RATE * 100),
      taxAmount: Math.round(taxAmount * 100) / 100,
      finalPrice: Math.round(finalPrice * 100) / 100
    };
  }
);
