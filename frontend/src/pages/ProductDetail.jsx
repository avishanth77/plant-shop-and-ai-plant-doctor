import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import '../styles/productdetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addItem } = useCart();

  const [plant, setPlant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/plants/${id}/`)
      .then((res) => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then(setPlant)
      .catch(() => setPlant(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    addItem(plant.id, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <main className="detail-page">
        <div className="detail-loading">Loading product details...</div>
      </main>
    );
  }

  if (!plant) {
    return (
      <main className="detail-page">
        <div className="cart-empty">
          <span className="material-symbols-outlined cart-empty-icon">inventory_2</span>
          <h2>Product not found</h2>
          <p>The plant you are looking for does not exist.</p>
          <Link to="/shop" className="btn-primary">Back to Shop</Link>
        </div>
      </main>
    );
  }

  const imageUrl = plant.image?.startsWith('http')
    ? plant.image
    : `http://127.0.0.1:8000${plant.image}`;

  return (
    <main className="detail-page">
      <Link to="/shop" className="detail-back">
        <span className="material-symbols-outlined">arrow_back</span>
        Back to Shop
      </Link>

      <div className="detail-layout">
        <div className="detail-image-section">
          <img src={imageUrl} alt={plant.name} className="detail-main-image" />
        </div>

        <div className="detail-info-section">
          <span className="detail-badge">{plant.primary_tag}</span>
          <h1 className="detail-name">{plant.name}</h1>
          <p className="detail-common-name">{plant.common_name}</p>

          <div className="detail-price-row">
            <span className="detail-price">₹{plant.price}</span>
            <span className="detail-size-badge">{plant.size}</span>
          </div>

          <div className="detail-section">
            <h3>Attributes</h3>
            <div className="detail-attributes">
              <div className="detail-attribute">
                <span className="material-symbols-outlined">light_mode</span>
                <div>
                  <div className="detail-attribute-label">Light</div>
                  <div className="detail-attribute-value">{plant.light_requirement}</div>
                </div>
              </div>
              <div className="detail-attribute">
                <span className="material-symbols-outlined">{plant.feature === 'Pet Friendly' ? 'pets' : 'air'}</span>
                <div>
                  <div className="detail-attribute-label">Feature</div>
                  <div className="detail-attribute-value">{plant.feature}</div>
                </div>
              </div>
              <div className="detail-attribute">
                <span className="material-symbols-outlined">straighten</span>
                <div>
                  <div className="detail-attribute-label">Size</div>
                  <div className="detail-attribute-value">{plant.size}</div>
                </div>
              </div>
              <div className="detail-attribute">
                <span className="material-symbols-outlined">inventory_2</span>
                <div>
                  <div className="detail-attribute-label">Tag</div>
                  <div className="detail-attribute-value">{plant.primary_tag}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h3>Quantity</h3>
            <div className="detail-quantity">
              <div className="quantity-selector">
                <button className="qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span className="qty-value">{quantity}</span>
                <button className="qty-btn" onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>
          </div>

          <button className="detail-add-btn" onClick={handleAddToCart}>
            <span className="material-symbols-outlined">{added ? 'check' : 'add_shopping_cart'}</span>
            {added ? 'Added to Cart!' : `Add to Cart — ₹${(parseFloat(plant.price) * quantity).toFixed(2)}`}
          </button>
        </div>
      </div>
    </main>
  );
}
