import React, { useState } from 'react';
import { Provider } from 'react-redux';
import { Routes, Route, Navigate } from 'react-router-dom';
import { store } from './store/store';
import StoreNavbar from './components/StoreNavbar';
import CartDrawer from './components/CartDrawer';
import ProtectedRoute from './components/ProtectedRoute';
import MiddlewareInspectorModal from './components/MiddlewareInspectorModal';
import ShopPage from './pages/ShopPage';
import LoginPage from './pages/LoginPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';
import './styles.css';

export default function Assignment12App({ basePath = '/assignment-12' }) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLogsOpen, setIsLogsOpen] = useState(false);
  const prefix = basePath || '';

  return (
    <Provider store={store}>
      <div className="a12-container">
        <StoreNavbar
          basePath={basePath}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenLogs={() => setIsLogsOpen(true)}
        />

        <main className="a12-main">
          <Routes>
            <Route path="/" element={<Navigate to={`${prefix}/shop`} replace />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/login" element={<LoginPage basePath={basePath} />} />
            <Route
              path="/checkout"
              element={
                <ProtectedRoute basePath={basePath}>
                  <CheckoutPage basePath={basePath} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute basePath={basePath}>
                  <OrdersPage basePath={basePath} />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          basePath={basePath}
        />

        <MiddlewareInspectorModal
          isOpen={isLogsOpen}
          onClose={() => setIsLogsOpen(false)}
        />
      </div>
    </Provider>
  );
}
