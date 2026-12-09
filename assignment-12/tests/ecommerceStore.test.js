import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createEcommerceStore } from '../store/store';
import {
  fetchProducts,
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
  selectFilteredSortedProducts,
  selectProductCategories,
  selectProductsMeta
} from '../store/productsSlice';
import {
  addToCart,
  updateQuantity,
  removeFromCart,
  applyCoupon,
  selectCartTotals,
  selectCartItemCount
} from '../store/cartSlice';
import { loginUser, logout, selectIsAuthenticated } from '../store/authSlice';
import { placeOrder, selectOrdersHistory, selectLatestOrder } from '../store/ordersSlice';
import { selectActionLogs } from '../store/analyticsMiddleware';

const sampleProducts = [
  { id: 1, title: 'Laptop Sleeve', price: 40, category: 'electronics', description: 'Protective sleeve', rating: { rate: 4.5, count: 10 } },
  { id: 2, title: 'Cotton Hoodie', price: 60, category: 'clothing', description: 'Warm fleece', rating: { rate: 4.0, count: 25 } },
  { id: 3, title: 'Gold Ring', price: 200, category: 'jewelery', description: 'Fine gold', rating: { rate: 4.9, count: 5 } }
];

describe('Assignment 12: Redux Toolkit E-Commerce Store', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches products via createAsyncThunk (fulfilled & rejected) and filters/sorts via memoized selectors', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => sampleProducts
    });

    const store = createEcommerceStore();
    await store.dispatch(fetchProducts());

    let state = store.getState();
    expect(selectProductsMeta(state).status).toBe('succeeded');
    expect(selectProductCategories(state)).toEqual(['all', 'electronics', 'clothing', 'jewelery']);

    store.dispatch(setSortBy('price-desc'));
    state = store.getState();
    expect(selectFilteredSortedProducts(state).map((p) => p.id)).toEqual([3, 2, 1]);

    store.dispatch(setSelectedCategory('electronics'));
    store.dispatch(setSearchQuery('sleeve'));
    state = store.getState();
    expect(selectFilteredSortedProducts(state)).toHaveLength(1);
    expect(selectFilteredSortedProducts(state)[0].id).toBe(1);

    // Rejected flow
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: false, status: 503 });
    await store.dispatch(fetchProducts());
    state = store.getState();
    expect(selectProductsMeta(state).status).toBe('failed');
    expect(selectProductsMeta(state).error).toContain('503');
  });

  it('manages cart items, coupon discounts, 18% tax, and final price via memoized selectors', () => {
    const store = createEcommerceStore();
    store.dispatch(addToCart({ id: 1, title: 'Laptop Sleeve', price: 100, image: '', category: 'electronics' }));
    store.dispatch(addToCart({ id: 2, title: 'Cotton Hoodie', price: 50, image: '', category: 'clothing' }));
    store.dispatch(updateQuantity({ id: 2, quantity: 2 }));

    let state = store.getState();
    expect(selectCartItemCount(state)).toBe(3);

    // Subtotal = 100 + 2*50 = 200; REDUX10 = 10% (-20) => taxable 180; tax 18% = 32.40; final = 212.40
    store.dispatch(applyCoupon('REDUX10'));
    state = store.getState();
    const totals = selectCartTotals(state);
    expect(totals.subtotal).toBe(200);
    expect(totals.discountAmount).toBe(20);
    expect(totals.taxAmount).toBe(32.4);
    expect(totals.finalPrice).toBe(212.4);

    store.dispatch(removeFromCart(1));
    expect(selectCartItemCount(store.getState())).toBe(2);
  });

  it('handles simulated auth, protected checkout async thunk, order history, and custom middleware logs', async () => {
    const store = createEcommerceStore();

    // Invalid login
    await store.dispatch(loginUser({ email: 'bad-email', password: '12' }));
    expect(selectIsAuthenticated(store.getState())).toBe(false);

    // Valid login
    await store.dispatch(loginUser({ name: 'Test User', email: 'test@example.com', password: 'secret' }));
    expect(selectIsAuthenticated(store.getState())).toBe(true);

    // Place order
    store.dispatch(addToCart({ id: 1, title: 'Laptop Sleeve', price: 100, image: '', category: 'electronics' }));
    const totals = selectCartTotals(store.getState());
    await store.dispatch(
      placeOrder({
        shipping: { fullName: 'Test User', email: 'test@example.com', address: '123 St', city: 'BLR', paymentMethod: 'Card' },
        items: store.getState().cart.items,
        totals,
        userEmail: 'test@example.com'
      })
    );

    const state = store.getState();
    expect(selectCartItemCount(state)).toBe(0);
    expect(selectOrdersHistory(state)).toHaveLength(1);
    expect(selectLatestOrder(state)?.totals.finalPrice).toBe(118);

    // Custom middleware logged actions
    expect(selectActionLogs(state).length).toBeGreaterThan(0);

    store.dispatch(logout());
    expect(selectIsAuthenticated(store.getState())).toBe(false);
  });
});
