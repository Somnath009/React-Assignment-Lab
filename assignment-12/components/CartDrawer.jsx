import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, Tag, ArrowRight, ShoppingBag } from 'lucide-react';
import {
  selectCartItems,
  selectCartTotals,
  selectCartCoupon,
  updateQuantity,
  removeFromCart,
  applyCoupon,
  clearCoupon,
  clearCart
} from '../store/cartSlice';

export default function CartDrawer({ isOpen, onClose, basePath }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const totals = useSelector(selectCartTotals);
  const { couponCode, couponError } = useSelector(selectCartCoupon);
  const [couponInput, setCouponInput] = useState(couponCode || '');

  if (!isOpen) return null;

  const prefix = basePath || '';

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    dispatch(applyCoupon(couponInput));
  };

  const handleProceedCheckout = () => {
    onClose();
    navigate(`${prefix}/checkout`);
  };

  return (
    <div className="a12-drawer-backdrop" onClick={onClose}>
      <aside
        className="a12-drawer"
        aria-label="Shopping cart drawer"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="a12-drawer-head">
          <h2>Your Cart ({items.length})</h2>
          <button
            type="button"
            className="a12-close-btn"
            onClick={onClose}
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        <div className="a12-drawer-body">
          {items.length === 0 ? (
            <div className="a12-drawer-empty">
              <ShoppingBag size={40} color="#64748b" />
              <p>Your cart is empty.</p>
              <small>Browse Fake Store products and add items to begin.</small>
            </div>
          ) : (
            <div className="a12-cart-list">
              {items.map((item) => (
                <div key={item.id} className="a12-cart-item">
                  <img src={item.image} alt={item.title} className="a12-cart-thumb" />
                  <div className="a12-cart-info">
                    <div className="a12-cart-title">{item.title}</div>
                    <div className="a12-cart-price">${(item.price * item.quantity).toFixed(2)}</div>
                    <div className="a12-qty-controls">
                      <button
                        type="button"
                        className="a12-qty-btn"
                        aria-label={`Decrease quantity of ${item.title}`}
                        onClick={() =>
                          dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                        }
                      >
                        <Minus size={13} />
                      </button>
                      <span className="a12-qty-val">{item.quantity}</span>
                      <button
                        type="button"
                        className="a12-qty-btn"
                        aria-label={`Increase quantity of ${item.title}`}
                        onClick={() =>
                          dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                        }
                      >
                        <Plus size={13} />
                      </button>
                      <button
                        type="button"
                        className="a12-remove-btn"
                        aria-label={`Remove ${item.title}`}
                        onClick={() => dispatch(removeFromCart(item.id))}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="a12-drawer-foot">
            <form onSubmit={handleCouponSubmit} className="a12-coupon-form">
              <label htmlFor="a12-coupon" className="visually-hidden">Coupon code</label>
              <input
                id="a12-coupon"
                type="text"
                className="a12-input"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Coupon: REDUX10, SAVE20, VIP30"
              />
              {couponCode ? (
                <button
                  type="button"
                  className="a12-btn-outline"
                  onClick={() => {
                    dispatch(clearCoupon());
                    setCouponInput('');
                  }}
                >
                  Clear
                </button>
              ) : (
                <button type="submit" className="a12-btn-outline">
                  <Tag size={14} /> Apply
                </button>
              )}
            </form>

            {couponError && <div className="a12-coupon-err">{couponError}</div>}
            {couponCode && !couponError && (
              <div className="a12-coupon-ok">
                Coupon <strong>{couponCode}</strong> applied ({totals.discountPercent}% off)
              </div>
            )}

            <div className="a12-totals">
              <div>
                <span>Subtotal</span>
                <span>${totals.subtotal.toFixed(2)}</span>
              </div>
              {totals.discountAmount > 0 && (
                <div className="a12-discount-row">
                  <span>Discount ({totals.discountPercent}%)</span>
                  <span>-${totals.discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div>
                <span>Tax ({totals.taxRatePercent}% GST)</span>
                <span>${totals.taxAmount.toFixed(2)}</span>
              </div>
              <div className="a12-final-row">
                <strong>Final Price</strong>
                <strong>${totals.finalPrice.toFixed(2)}</strong>
              </div>
            </div>

            <div className="a12-drawer-cta-row">
              <button
                type="button"
                className="a12-btn-outline"
                onClick={() => dispatch(clearCart())}
              >
                Clear Cart
              </button>
              <button
                type="button"
                className="a12-btn-primary"
                onClick={handleProceedCheckout}
              >
                Checkout <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
