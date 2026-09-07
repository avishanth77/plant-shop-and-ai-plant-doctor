import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import '../styles/navbar.css';

export default function Navbar() {
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  const isActive = (path) => {
    if (path === '/care') return location.pathname.startsWith('/care');
    return location.pathname === path;
  };

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-container">
        <Link to="/" className="brand" onClick={close}>Verdant</Link>

        <nav className="nav-menu">
          <Link to="/" className={`nav-item ${isActive('/') ? 'active' : ''}`}>Home</Link>
          <Link to="/shop" className={`nav-item ${isActive('/shop') ? 'active' : ''}`}>Shop</Link>
          <Link to="/care" className={`nav-item ${isActive('/care') ? 'active' : ''}`}>Care Guides</Link>
          <Link to="/story" className={`nav-item ${isActive('/story') ? 'active' : ''}`}>Our Story</Link>
          <Link to="/doctor" className={`nav-item ${isActive('/doctor') ? 'active' : ''}`}>Ai Plant Doctor</Link>
        </nav>

        <div className="header-actions">
          <button className="action-btn">
            <span className="material-symbols-outlined">search</span>
          </button>
          <Link to="/cart" className="action-btn cart-btn">
            <span className="material-symbols-outlined">shopping_cart</span>
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </Link>
          {isAuthenticated ? (
            <div className="user-menu">
              {user && (user.is_staff || user.is_superuser) && (
                <Link to="/admin-dashboard" className="action-btn" title="Admin Portal">
                  <span className="material-symbols-outlined" style={{ color: '#2e7d32' }}>admin_panel_settings</span>
                </Link>
              )}
              <Link to="/orders" className="action-btn" title="Orders">
                <span className="material-symbols-outlined">receipt_long</span>
              </Link>
              <button className="action-btn" onClick={logout} title="Logout">
                <span className="material-symbols-outlined">logout</span>
              </button>
            </div>
          ) : (
            <Link to="/login" className="action-btn">
              <span className="material-symbols-outlined">account_circle</span>
            </Link>
          )}
        </div>

        <button
          className="hamburger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <nav className="mobile-nav">
            <Link to="/" className={`mobile-nav-item ${isActive('/') ? 'active' : ''}`} onClick={close}>Home</Link>
            <Link to="/shop" className={`mobile-nav-item ${isActive('/shop') ? 'active' : ''}`} onClick={close}>Shop</Link>
            <Link to="/care" className={`mobile-nav-item ${isActive('/care') ? 'active' : ''}`} onClick={close}>Care Guides</Link>
            <Link to="/story" className={`mobile-nav-item ${isActive('/story') ? 'active' : ''}`} onClick={close}>Our Story</Link>
            <Link to="/doctor" className={`mobile-nav-item ${isActive('/doctor') ? 'active' : ''}`} onClick={close}>Ai Plant Doctor</Link>
          </nav>

          <div className="mobile-actions">
            <Link to="/cart" className="mobile-action-btn cart-btn" onClick={close}>
              <span className="material-symbols-outlined">shopping_cart</span>
              {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
            </Link>
            {isAuthenticated ? (
              <>
                {user && (user.is_staff || user.is_superuser) && (
                  <Link to="/admin-dashboard" className="mobile-action-btn" onClick={close} title="Admin Portal">
                    <span className="material-symbols-outlined" style={{ color: '#2e7d32' }}>admin_panel_settings</span>
                  </Link>
                )}
                <Link to="/orders" className="mobile-action-btn" onClick={close}>
                  <span className="material-symbols-outlined">receipt_long</span>
                </Link>
                <button
                  className="mobile-action-btn"
                  onClick={() => { logout(); close(); }}
                  title="Logout"
                >
                  <span className="material-symbols-outlined">logout</span>
                </button>
              </>
            ) : (
              <Link to="/login" className="mobile-action-btn" onClick={close}>
                <span className="material-symbols-outlined">account_circle</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
