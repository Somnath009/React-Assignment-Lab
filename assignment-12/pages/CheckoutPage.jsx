import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, CreditCard, Loader2, AlertCircle, ShoppingBag } from 'lucide-react';
import { selectCartItems, selectCartTotals } from '../store/cartSlice';
import { selectAuth } from '../store/authSlice';
import { placeOrder, selectCheckoutStatus } from '../store/ordersSlice';

export default function CheckoutPage({ basePath }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const totals = useSelector(selectCartTotals);
  const { user } = useSelector(selectAuth);
  const checkoutState = useSelector(selectCheckoutStatus);

  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [address, setAddress] = useState('221B Tech Park Avenue, Bengaluru');
  const [city, setCity] = useState('Bengaluru');
  const [paymentMethod, setPaymentMethod] = useState('Card •••• 4242');

  const prefix = basePath || '';

  const handleCheckout = async (e) => {
    e.preventDefault();
    const actionResult = await dispatch(
      placeOrder({
        shipping: { fullName, email, address, city, paymentMethod },
        items,
        totals,
        userEmail: user?.email
      })
    );
    if (placeOrder.fulfilled.match(actionResult)) {
      navigate(`${prefix}/orders`);
    }
  };

  if (items.length === 0) {
    return (
      <div className="a12-page">
        <div className="a12-state-box">
          <ShoppingBag size={40} color="#64748b" />
          <h1 className="a12-state-title">Your cart is empty</h1>
          <p className="a12-state-sub">Add products from the shop before proceeding to checkout.</p>
          <Link to={`${prefix}/shop`} className="a12-btn-primary">
            Return to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="a12-page">
      <div className="a12-section-head">
        <div className="a12-eyebrow">
          <ShieldCheck size={14} /> Protected Checkout Workflow
        </div>
        <h1 className="a12-title">Complete Your Order</h1>
      </div>

      {checkoutState.error && (
        <div className="a12-auth-err" role="alert">
          <AlertCircle size={16} /> {checkoutState.error}
        </div>
      )}

      <div className="a12-checkout-grid">
        <form onSubmit={handleCheckout} className="a12-panel a12-form">
          <h2 className="a12-panel-title">Shipping &amp; Payment</h2>

          <div className="a12-field">
            <label htmlFor="co-name" className="a12-label">Recipient Full Name</label>
            <input
              id="co-name"
              type="text"
              className="a12-input"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="a12-field">
            <label htmlFor="co-email" className="a12-label">Confirmation Email</label>
            <input
              id="co-email"
              type="email"
              className="a12-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="a12-field">
            <label htmlFor="co-address" className="a12-label">Street Address</label>
            <input
              id="co-address"
              type="text"
              className="a12-input"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>

          <div className="a12-form-row">
            <div className="a12-field">
              <label htmlFor="co-city" className="a12-label">City</label>
              <input
                id="co-city"
                type="text"
                className="a12-input"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>

            <div className="a12-field">
              <label htmlFor="co-payment" className="a12-label">Payment Method</label>
              <select
                id="co-payment"
                className="a12-select"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="Card •••• 4242">Card •••• 4242</option>
                <option value="UPI Instant Pay">UPI Instant Pay</option>
                <option value="Cash on Delivery">Cash on Delivery</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="a12-btn-primary a12-btn-full"
            disabled={checkoutState.status === 'loading'}
          >
            {checkoutState.status === 'loading' ? (
              <>
                <Loader2 size={16} className="a12-spin" /> Processing Order...
              </>
            ) : (
              <>
                <CreditCard size={16} /> Place Order (${totals.finalPrice.toFixed(2)})
              </>
            )}
          </button>
        </form>

        <aside className="a12-panel">
          <h2 className="a12-panel-title">Order Summary ({items.length})</h2>
          <div className="a12-summary-items">
            {items.map((item) => (
              <div key={item.id} className="a12-summary-item">
                <span>{item.quantity} × {item.title}</span>
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
              </div>
            ))}
          </div>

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
              <strong>Total Due</strong>
              <strong>${totals.finalPrice.toFixed(2)}</strong>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
