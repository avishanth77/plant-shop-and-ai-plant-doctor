import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import '../styles/shopproduct.css';

export default function FeaturedProducts() {
  const [plants, setPlants] = useState([]);
  const [search, setSearch] = useState('');
  const [activeSize, setActiveSize] = useState('');
  const [lightReq, setLightReq] = useState('');
  const [feature, setFeature] = useState('');
  const [sortBy, setSortBy] = useState('Recommended');
  const { isAuthenticated } = useAuth();
  const { addItem } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams({
      search,
      size: activeSize,
      light: lightReq,
      feature,
      sort: sortBy
    });

    fetch(`http://127.0.0.1:8000/api/plants/?${params.toString()}`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => setPlants(data))
      .catch(err => console.error("Error fetching shop items:", err));
  }, [search, activeSize, lightReq, feature, sortBy]);

  return (
    <main className="shop-main">
      <div className="shop-header-banner">
        <div>
          <h1 className="shop-title">All Plants</h1>
          <p className="shop-subtitle">Curated greenery for your sanctuary.</p>
        </div>
        <div className="sort-container">
          <span>Sort by:</span>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
            <option value="Recommended">Recommended</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="search-wrapper">
        <span className="material-symbols-outlined search-icon">search</span>
        <input 
          type="text" 
          placeholder="Search plants..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <nav className="filter-nav">
        <div className="filter-container">
          <span className="filter-label">Filters:</span>
          <select value={lightReq} onChange={(e) => setLightReq(e.target.value)} className="filter-dropdown">
            <option value="">Light Requirements</option>
            <option value="Low Light">Low Light</option>
            <option value="Bright Light">Bright Light</option>
          </select>
          <div className="filter-divider"></div>
          <select value={feature} onChange={(e) => setFeature(e.target.value)} className="filter-dropdown">
            <option value="">Features</option>
            <option value="Pet Friendly">Pet Friendly</option>
            <option value="Air Purifying">Air Purifying</option>
          </select>
          <div className="filter-divider"></div>
          <select value={activeSize} onChange={(e) => setActiveSize(e.target.value)} className="filter-dropdown">
            <option value="">Size</option>
            <option value="Small">Small</option>
            <option value="Medium">Medium</option>
            <option value="Large">Large</option>
          </select>
        </div>
      </nav>

      <section className="shop-grid-section">
        <div className="shop-row-grid">
          {plants.map((plant) => (
            <div className="grid-card-item" key={plant.id}>
              <Link to={`/product/${plant.id}`} className="product-card-link" style={{ textDecoration: 'none' }}>
                <article className="product-card-ambient">
                  <div className="card-badge-container">
                    <span className="card-badge">{plant.primary_tag}</span>
                  </div>
                  <div className="image-frame">
                    <img 
                      src={plant.image.startsWith('http') ? plant.image : `http://127.0.0.1:8000${plant.image}`} 
                      alt={plant.name} 
                      className="zoom-image" 
                    />
                  </div>
                  <div className="card-content">
                    <h3 className="plant-name-text">{plant.name}</h3>
                    <p className="plant-common-name">{plant.common_name}</p>
                    <div className="card-footer-meta">
                      <span className="plant-price-text">${plant.price}</span>
                      <button
                        className="add-cart-circle"
                        aria-label="Add to cart"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          if (!isAuthenticated) {
                            navigate('/login');
                          } else {
                            addItem(plant.id);
                          }
                        }}
                      >
                        <span className="material-symbols-outlined">add</span>
                      </button>
                    </div>
                  </div>
                </article>
              </Link>
            </div>
          ))}
        </div>
        {plants.length === 0 && (
          <div className="no-results">No plants matching your active search filters were found.</div>
        )}
      </section>
    </main>
  );
}