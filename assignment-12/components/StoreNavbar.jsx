import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  ShoppingBag,
  ShoppingCart,
  PackageCheck,
  LogIn,
  LogOut,
  Activity,
  UserCheck
} from 'lucide-react';
import { selectCartItemCount } from '../store/cartSlice';
import { selectAuth, logout } from '../store/authSlice';
import { selectActionLogs } from '../store/analyticsMiddleware';

export default function StoreNavbar({ basePath, onOpenCart, onOpenLogs }) {
  const dispatch = useDispatch();
  const cartCount = useSelector(selectCartItemCount);
  const { user } = useSelector(selectAuth);
  const logs = useSelector(selectActionLogs);

  const prefix = basePath || '';

  return (
    <header className="a12-nav">
      <div className="a12-nav-inner">
        <Link to={`${prefix}/shop`} className="a12-brand">
          <ShoppingBag size={22} color="#38bdf8" />
          <span>ReduxMart</span>
        </Link>

        <nav aria-label="E-Commerce navigation" className="a12-nav-links">
          <NavLink
            to={`${prefix}/shop`}
            className={({ isActive }) => `a12-nav-link ${isActive ? 'active' : ''}`}
          >
            Shop
          </NavLink>
          <NavLink
            to={`${prefix}/checkout`}
            className={({ isActive }) => `a12-nav-link ${isActive ? 'active' : ''}`}
          >
            Checkout
          </NavLink>
          <NavLink
            to={`${prefix}/orders`}
            className={({ isActive }) => `a12-nav-link ${isActive ? 'active' : ''}`}
          >
            <PackageCheck size={15} /> Orders
          </NavLink>
        </nav>

        <div className="a12-nav-actions">
          <button
            type="button"
            className="a12-logs-btn"
            onClick={onOpenLogs}
            title="Inspect Redux Middleware Action Logs"
          >
            <Activity size={15} /> Logs ({logs.length})
          </button>

          {user ? (
            <div className="a12-user-pill">
              <UserCheck size={14} color="#34d399" />
              <span>{user.name}</span>
              <button
                type="button"
                className="a12-logout-btn"
                onClick={() => dispatch(logout())}
                title="Sign out"
                aria-label="Logout"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <Link to={`${prefix}/login`} className="a12-login-link">
              <LogIn size={15} /> Login
            </Link>
          )}

          <button
            type="button"
            className="a12-cart-btn"
            onClick={onOpenCart}
            aria-label={`Open shopping cart with ${cartCount} items`}
          >
            <ShoppingCart size={17} />
            <span>Cart</span>
            {cartCount > 0 && <span className="a12-cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
