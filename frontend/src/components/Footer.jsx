import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-column footer-brand-col">
          <Link to="/" className="footer-brand">Verdant</Link>
          <p className="footer-desc">
            Premium indoor plants for mindful living. We bring nature's finest botanicals to your doorstep, curated for beauty and resilience.
          </p>
          <div className="social-links">
            <a href="#" className="social-link" aria-label="Instagram">
              <span className="material-symbols-outlined">photo_camera</span>
            </a>
            <a href="#" className="social-link" aria-label="Pinterest">
              <span className="material-symbols-outlined">pinterest</span>
            </a>
            <a href="#" className="social-link" aria-label="Facebook">
              <span className="material-symbols-outlined">facebook</span>
            </a>
            <a href="#" className="social-link" aria-label="X">
              <span className="material-symbols-outlined">alternate_email</span>
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Quick Links</h4>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/care">Care Guides</Link>
            <Link to="/story">Our Story</Link>
            <Link to="/doctor">AI Plant Doctor</Link>
          </div>
        </div>

        <div className="footer-column">
          <h4>Categories</h4>
          <div className="footer-links">
            <Link to="/shop?light=Low+Light">Low Light</Link>
            <Link to="/shop?light=Bright+Light">Bright Light</Link>
            <Link to="/shop?feature=Pet+Friendly">Pet Friendly</Link>
            <Link to="/shop?feature=Air+Purifying">Air Purifying</Link>
            <Link to="/shop">All Plants</Link>
          </div>
        </div>

        <div className="footer-column">
          <h4>Contact</h4>
          <div className="footer-contact">
            <div className="contact-item">
              <span className="material-symbols-outlined">mail</span>
              <span>hello@verdant.com</span>
            </div>
            <div className="contact-item">
              <span className="material-symbols-outlined">call</span>
              <span>+91 98765 43210</span>
            </div>
            <div className="contact-item">
              <span className="material-symbols-outlined">location_on</span>
              <span>Mumbai, India</span>
            </div>
          </div>
        </div>

        <div className="footer-column footer-newsletter-col">
          <h4>Stay in Touch</h4>
          <p className="newsletter-text">Get plant care tips, new arrivals, and exclusive offers.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <div className="newsletter-input-wrap">
              <input
                type="email"
                className="newsletter-input"
                placeholder="Your email address"
                required
              />
              <button type="submit" className="newsletter-btn">
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>&copy; 2025 Verdant. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <span className="legal-dot"></span>
            <a href="#">Terms &amp; Conditions</a>
            <span className="legal-dot"></span>
            <a href="#">Shipping &amp; Returns</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
