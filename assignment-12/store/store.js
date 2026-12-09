import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice';
import cartReducer from './cartSlice';
import authReducer from './authSlice';
import ordersReducer from './ordersSlice';
import {
  analyticsReducer,
  createAnalyticsAndPersistenceMiddleware
} from './analyticsMiddleware';

export function createEcommerceStore(preloadedState) {
  return configureStore({
    reducer: {
      products: productsReducer,
      cart: cartReducer,
      auth: authReducer,
      orders: ordersReducer,
      analytics: analyticsReducer
    },
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(createAnalyticsAndPersistenceMiddleware())
  });
}

export const store = createEcommerceStore();
