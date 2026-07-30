import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/cart.css';

export default function CartPage() {
  const {
    items, loading, error, itemCount,
    subtotal, shipping, tax, total,
    updateQuantity, removeItem,
  } = useCart();

  if (loading) {
    return (
      <main className="cart-page">
        <div className="cart-loading">Loading your cart...</div>
      </main>
    );
  }

  if (!items || items.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-empty">
          <span className="material-symbols-outlined cart-empty-icon">shopping_cart</span>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any plants yet.</p>
          <Link to="/shop" className="btn-primary">Browse Plants</Link>
        </div>
      </main>
    );
  }

  const imageUrl = (path) =>
    path?.startsWith('http') ? path : `http://127.0.0.1:8000${path}`;

  return (
    <main className="cart-page">
      <div className="cart-header">
        <div>
          <h1 className="cart-title">Shopping Cart</h1>
          <p className="cart-count">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
        </div>
      </div>

      {error && <div className="auth-error" style={{ marginBottom: 16 }}>{error}</div>}

      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <img
                src={imageUrl(item.product?.image)}
                alt={item.product?.name}
                className="cart-item-image"
              />
              <div className="cart-item-details">
                <div>
                  <h3 className="cart-item-name">{item.product?.name}</h3>
                  <p className="cart-item-meta">{item.product?.common_name}</p>
                </div>
                <div className="cart-item-actions">
                  <div className="quantity-control">
                    <button
                      className="qty-btn"
                      onClick={() => {
                        if (item.quantity > 1) {
                          updateQuantity(item.id, item.quantity - 1);
                        }
                      }}
                    >
                      -
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="cart-item-total">
                <span className="cart-item-price">₹{item.product?.price}</span>
                <span className="cart-item-subtotal">
                  ₹{item.subtotal}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-row">
            <span>Tax (5%)</span>
            <span>₹{tax.toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="checkout-btn">
            Proceed to Checkout
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
          <div style={{ textAlign: 'center' }}>
            <Link to="/shop" className="continue-shopping">
              <span className="material-symbols-outlined">arrow_back</span>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
