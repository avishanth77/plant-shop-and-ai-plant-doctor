import React from 'react';
import '../styles/ProductGrid.css';

export default function ProductGrid({ plants }) {
  return (
    <section className="featured-section" id="featured">
      <div className="section-container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Featured Favorites</h2>
            <p className="section-subtitle">Curated selections for the modern indoor gardener.</p>
          </div>
          <a href="/shop" className="view-all-desktop">
            View All <span className="material-icons-outlined">arrow_forward</span>
          </a>
        </div>

        <div className="grid-layout">
          {plants.map((plant) => (
            <div className="product-card" key={plant.id}>
              <div className="image-wrapper">
                <div className="product-image" style={{backgroundImage: `url(${plant.image})`}}></div>
                <button className="favorite-btn">
                  <span className="material-icons-outlined">favorite</span>
                </button>
                <div className="tag-container">
                  {plant.tags.map((tag, idx) => (
                    <span key={idx} className="plant-tag">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="product-info">
                <h3>{plant.name}</h3>
                <div className="product-meta">
                  <span className="price">${plant.price}</span>
                  <span className="dot"></span>
                  <span className="size">{plant.size}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mobile-footer-action">
          <a href="/shop" className="view-all-mobile">View All Plants</a>
        </div>
      </div>
    </section>
  );
}