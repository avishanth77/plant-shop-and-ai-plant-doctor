import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getOrders } from '../api/orders';
import '../styles/orders.css';

export default function OrderHistory() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    getOrders()
      .then(setOrders)
      .catch(() => setError('Failed to load orders.'))
      .finally(() => setLoading(false));
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  if (loading) {
    return (
      <main className="order-page">
        <div className="cart-loading">Loading orders...</div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="order-page">
        <div className="cart-empty">
          <h2>Something went wrong</h2>
          <p>{error}</p>
        </div>
      </main>
    );
  }

  if (orders.length === 0) {
    return (
      <main className="order-page">
        <div className="orders-empty">
          <span className="material-symbols-outlined orders-empty-icon">receipt_long</span>
          <h2>No orders yet</h2>
          <p>When you place an order, it will appear here.</p>
          <Link to="/shop" className="btn-primary">Start Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="order-page">
      <div className="orders-header">
        <div>
          <h1 className="orders-title">Order History</h1>
          <p className="cart-count">{orders.length} {orders.length === 1 ? 'order' : 'orders'}</p>
        </div>
        <Link to="/shop" className="btn-primary" style={{ textDecoration: 'none' }}>
          Continue Shopping
        </Link>
      </div>

      <div className="orders-table">
        <table>
          <thead>
            <tr>
              <th>Order #</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>
                  <Link to={`/order-confirmation/${order.id}`} className="order-link">
                    #{order.id}
                  </Link>
                </td>
                <td>{new Date(order.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                <td>{order.items?.length || 0}</td>
                <td>₹{parseFloat(order.total).toFixed(2)}</td>
                <td>
                  <span className={`order-status ${order.status}`}>{order.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
