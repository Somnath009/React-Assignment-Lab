import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { CheckCircle2, Package, ShoppingBag } from 'lucide-react';
import { selectOrdersHistory, selectLatestOrder, clearLatestOrder } from '../store/ordersSlice';

export default function OrdersPage({ basePath }) {
  const dispatch = useDispatch();
  const orders = useSelector(selectOrdersHistory);
  const latestOrder = useSelector(selectLatestOrder);
  const prefix = basePath || '';

  return (
    <div className="a12-page">
      <div className="a12-section-head">
        <div className="a12-eyebrow">Protected Orders &amp; Confirmation</div>
        <h1 className="a12-title">Order History</h1>
      </div>

      {latestOrder && (
        <div className="a12-confirm-banner" role="status">
          <div className="a12-confirm-left">
            <CheckCircle2 size={26} color="#34d399" />
            <div>
              <h2>Order Confirmed! ({latestOrder.id})</h2>
              <p>
                Thank you, {latestOrder.shipping?.fullName}. Paid{' '}
                <strong>${latestOrder.totals.finalPrice.toFixed(2)}</strong> via{' '}
                {latestOrder.shipping?.paymentMethod}.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="a12-btn-outline"
            onClick={() => dispatch(clearLatestOrder())}
          >
            Dismiss
          </button>
        </div>
      )}

      {orders.length === 0 ? (
        <div className="a12-state-box">
          <Package size={40} color="#64748b" />
          <p className="a12-state-title">No orders placed yet</p>
          <p className="a12-state-sub">Complete a checkout to view your order confirmation and history.</p>
          <Link to={`${prefix}/shop`} className="a12-btn-primary">
            <ShoppingBag size={16} /> Start Shopping
          </Link>
        </div>
      ) : (
        <div className="a12-orders-list">
          {orders.map((order) => (
            <article key={order.id} className="a12-panel">
              <div className="a12-order-top">
                <div>
                  <h2 className="a12-order-id">{order.id}</h2>
                  <span className="a12-order-date">
                    {new Date(order.createdAt).toLocaleString()} · {order.shipping?.city}
                  </span>
                </div>
                <span className="a12-order-status">{order.status}</span>
              </div>

              <div className="a12-order-items">
                {order.items.map((item) => (
                  <div key={item.id} className="a12-order-item">
                    <span>{item.quantity} × {item.title}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="a12-order-foot">
                <span>
                  Subtotal: ${order.totals.subtotal.toFixed(2)} · Discount: -${order.totals.discountAmount.toFixed(2)} · Tax: ${order.totals.taxAmount.toFixed(2)}
                </span>
                <strong className="a12-order-total">
                  Final Paid: ${order.totals.finalPrice.toFixed(2)}
                </strong>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
