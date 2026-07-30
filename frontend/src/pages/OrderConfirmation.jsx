import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrder } from '../api/orders';
import '../styles/orders.css';

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getOrder(orderId)
      .then(setOrder)
      .catch(() => setError('Failed to load order details.'))
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) {
    return (
      <main className="order-page">
        <div className="cart-loading">Loading order details...</div>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="order-page">
        <div className="cart-empty">
          <h2>Order not found</h2>
          <p>{error || 'The order you are looking for does not exist.'}</p>
          <Link to="/shop" className="btn-primary">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  const addr = order.shipping_address || {};

  return (
    <main className="order-page">
      <div className="order-confirm-header">
        <span className="material-symbols-outlined order-confirm-icon">check_circle</span>
        <h1>Order Confirmed!</h1>
        <p>Thank you for your purchase. Your plants are on their way.</p>
        <span className="order-number">Order #{order.id}</span>
      </div>

      <div className="order-detail-card">
        <h2>Items</h2>
        <div className="order-items">
          {order.items?.map((item) => (
            <div className="order-item-row" key={item.id}>
              <div>
                <div className="order-item-name">{item.product_name}</div>
                <div className="order-item-qty">Qty: {item.quantity}</div>
              </div>
              <div className="order-item-price">₹{item.product_price}</div>
            </div>
          ))}
        </div>
        <div className="order-totals">
          <div className="summary-row"><span>Subtotal</span><span>₹{parseFloat(order.subtotal).toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>₹{parseFloat(order.shipping).toFixed(2)}</span></div>
          <div className="summary-row"><span>Tax</span><span>₹{parseFloat(order.tax).toFixed(2)}</span></div>
          <div className="summary-row total"><span>Total</span><span>₹{parseFloat(order.total).toFixed(2)}</span></div>
        </div>
      </div>

      <div className="order-detail-card">
        <h2>Shipping Address</h2>
        <div className="order-shipping-address">
          <p>{addr.full_name}</p>
          <p>{addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}</p>
          <p>{addr.city}, {addr.state} {addr.zip}</p>
          {addr.phone && <p>Phone: {addr.phone}</p>}
        </div>
      </div>

      <div className="order-detail-card">
        <h2>Status</h2>
        <p style={{ color: 'var(--color-on-surface-variant)' }}>
          Your order is currently <strong style={{ color: 'var(--color-primary)' }}>{order.status}</strong>.
          We'll send you a confirmation once it ships.
        </p>
      </div>

      <div className="order-actions">
        <Link to="/shop" className="btn-primary">Continue Shopping</Link>
        <Link to="/orders" className="btn-outline">View All Orders</Link>
      </div>
    </main>
  );
}
