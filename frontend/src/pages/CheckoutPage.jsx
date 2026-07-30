import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { createPaymentIntent, confirmPayment } from '../api/orders';
import api from '../api/axios';
import '../styles/checkout.css';

const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripeAvailable = stripeKey && stripeKey !== 'pk_test_xxxxxxxxxxxxx';
const stripePromise = stripeAvailable ? loadStripe(stripeKey) : null;

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { items, subtotal, shipping, tax, total, fetchCart } = useCart();

  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [shippingAddress, setShippingAddress] = useState({
    full_name: '', line1: '', line2: '', city: '', state: '', zip: '', phone: '',
  });
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);
  const [cartLoaded, setCartLoaded] = useState(false);

  useEffect(() => {
    if (items) setCartLoaded(true);
  }, [items]);

  const handleAddressChange = (e) =>
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });

  const isAddressValid = () =>
    shippingAddress.full_name && shippingAddress.line1 &&
    shippingAddress.city && shippingAddress.state && shippingAddress.zip;

  const placeCodOrder = async () => {
    const { data } = await api.post('/api/orders/create/', {
      shipping_address: shippingAddress,
      payment_method: 'cod',
    });
    await fetchCart();
    navigate(`/order-confirmation/${data.id}`);
  };

  const placeMockCardOrder = async () => {
    const { data } = await api.post('/api/orders/create/', {
      shipping_address: shippingAddress,
      payment_method: 'card',
    });
    await fetchCart();
    navigate(`/order-confirmation/${data.id}`);
  };

  const payWithStripe = async () => {
    if (!stripe || !elements) return;

    const paymentData = await createPaymentIntent();

    const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(
      paymentData.clientSecret,
      { payment_method: { card: elements.getElement(CardElement) } }
    );

    if (stripeError) {
      setError(stripeError.message);
      return;
    }

    if (paymentIntent.status === 'succeeded') {
      const result = await confirmPayment(paymentIntent.id, shippingAddress);
      await fetchCart();
      navigate(`/order-confirmation/${result.id}`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAddressValid()) return;

    setProcessing(true);
    setError('');

    try {
      if (paymentMethod === 'cod') {
        await placeCodOrder();
      } else if (paymentMethod === 'card_mock') {
        await placeMockCardOrder();
      } else {
        await payWithStripe();
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Something went wrong. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const imageUrl = (path) =>
    path?.startsWith('http') ? path : `http://127.0.0.1:8000${path}`;

  if (!cartLoaded) {
    return <main className="checkout-page"><div className="cart-loading">Loading checkout...</div></main>;
  }

  if (!items || items.length === 0) {
    return (
      <main className="checkout-page">
        <div className="cart-empty">
          <span className="material-symbols-outlined cart-empty-icon">shopping_cart</span>
          <h2>Your cart is empty</h2>
          <p>Add some plants before checking out.</p>
          <a href="/shop" className="btn-primary">Browse Plants</a>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <h1 className="checkout-title">Checkout</h1>
      <p className="checkout-subtitle">Complete your order</p>

      <div className="checkout-layout">
        <div>
          <form onSubmit={handleSubmit}>
            <div className="checkout-form-section">
              <h2>Shipping Information</h2>
              <div className="auth-form">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" name="full_name" className="form-input" placeholder="John Doe"
                    value={shippingAddress.full_name} onChange={handleAddressChange} required />
                </div>
                <div className="form-group">
                  <label>Address Line 1 *</label>
                  <input type="text" name="line1" className="form-input" placeholder="123 Main Street"
                    value={shippingAddress.line1} onChange={handleAddressChange} required />
                </div>
                <div className="form-group">
                  <label>Address Line 2</label>
                  <input type="text" name="line2" className="form-input" placeholder="Apt, Suite, etc."
                    value={shippingAddress.line2} onChange={handleAddressChange} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>City *</label>
                    <input type="text" name="city" className="form-input" placeholder="Mumbai"
                      value={shippingAddress.city} onChange={handleAddressChange} required />
                  </div>
                  <div className="form-group">
                    <label>State *</label>
                    <input type="text" name="state" className="form-input" placeholder="Maharashtra"
                      value={shippingAddress.state} onChange={handleAddressChange} required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>ZIP Code *</label>
                    <input type="text" name="zip" className="form-input" placeholder="400001"
                      value={shippingAddress.zip} onChange={handleAddressChange} required />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input type="tel" name="phone" className="form-input" placeholder="+91 98765 43210"
                      value={shippingAddress.phone} onChange={handleAddressChange} />
                  </div>
                </div>
              </div>
            </div>

            <div className="checkout-form-section">
              <h2>Payment Method</h2>
              {error && <div className="payment-error">{error}</div>}

              <label className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}>
                <input type="radio" name="payment" value="cod"
                  checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                <div className="payment-option-content">
                  <span className="material-symbols-outlined">payments</span>
                  <div>
                    <strong>Cash on Delivery</strong>
                    <p>Pay when your plants arrive</p>
                  </div>
                </div>
              </label>

              {stripeAvailable && (
                <label className={`payment-option ${paymentMethod === 'card_stripe' ? 'selected' : ''}`}>
                  <input type="radio" name="payment" value="card_stripe"
                    checked={paymentMethod === 'card_stripe'} onChange={() => setPaymentMethod('card_stripe')} />
                  <div className="payment-option-content">
                    <span className="material-symbols-outlined">credit_card</span>
                    <div>
                      <strong>Card Payment</strong>
                      <p>Pay securely with credit / debit card</p>
                    </div>
                  </div>
                </label>
              )}

              <label className={`payment-option ${paymentMethod === 'card_mock' ? 'selected' : ''}`}>
                <input type="radio" name="payment" value="card_mock"
                  checked={paymentMethod === 'card_mock'} onChange={() => setPaymentMethod('card_mock')} />
                <div className="payment-option-content">
                  <span className="material-symbols-outlined">credit_score</span>
                  <div>
                    <strong>Test Card (Demo)</strong>
                    <p>Use fake card details for testing</p>
                  </div>
                </div>
              </label>

              {paymentMethod === 'card_stripe' && (
                <div className="stripe-card-wrapper">
                  <CardElement
                    options={{
                      style: {
                        base: {
                          fontSize: '16px',
                          fontFamily: '"Plus Jakarta Sans", sans-serif',
                          color: '#1b1c19',
                          '::placeholder': { color: '#737973' },
                        },
                      },
                    }}
                  />
                </div>
              )}

              {paymentMethod === 'card_mock' && (
                <div className="mock-card-details">
                  <p className="mock-card-hint">
                    Use any of these test card numbers for demo:
                  </p>
                  <div className="mock-card-numbers">
                    <code>4242 4242 4242 4242</code> — Visa (success)
                    <br />
                    <code>4000 0025 0000 3155</code> — 3D Secure auth
                    <br />
                    <code>4000 0000 0000 0002</code> — Declined
                  </div>
                  <div className="mock-card-fields">
                    <div className="form-group">
                      <label>Card Number</label>
                      <input type="text" className="form-input" placeholder="4242 4242 4242 4242" disabled />
                    </div>
                    <div className="form-row-inner">
                      <div className="form-group">
                        <label>Expiry</label>
                        <input type="text" className="form-input" placeholder="12/28" disabled />
                      </div>
                      <div className="form-group">
                        <label>CVV</label>
                        <input type="text" className="form-input" placeholder="123" disabled />
                      </div>
                    </div>
                  </div>
                  <p className="mock-card-note">
                    This is a simulated payment. The order will be created without a real charge.
                  </p>
                </div>
              )}
            </div>

            <button type="submit" className="pay-button"
              disabled={processing || !isAddressValid() || (paymentMethod === 'card_stripe' && (!stripe || !stripePromise))}>
              {processing ? (
                <><span className="spinner"></span> Processing...</>
              ) : (
                `Pay ₹${total.toFixed(2)}`
              )}
            </button>
          </form>
        </div>

        <div className="checkout-summary">
          <h2>Order Summary</h2>
          {items.map((item) => (
            <div className="checkout-summary-item" key={item.id}>
              <img src={imageUrl(item.product?.image)} alt={item.product?.name} className="checkout-summary-img" />
              <div className="checkout-summary-info">
                <div className="checkout-summary-name">{item.product?.name}</div>
                <div className="checkout-summary-qty">Qty: {item.quantity}</div>
              </div>
              <div className="checkout-summary-price">₹{item.subtotal}</div>
            </div>
          ))}
          <div style={{ marginTop: 16 }}>
            <div className="summary-row"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}</span></div>
            <div className="summary-row"><span>Tax (5%)</span><span>₹{tax.toFixed(2)}</span></div>
            <div className="summary-row total"><span>Total</span><span>₹{total.toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) navigate('/login');
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}
