import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  getAdminStats,
  getAdminOrders,
  updateOrderStatus,
  createPlantProduct,
  updatePlantProduct,
  deletePlantProduct,
} from '../api/admin';
import '../styles/admin.css';

const SIZES = ['Small', 'Medium', 'Large'];
const LIGHTS = ['Low Light', 'Bright Light'];
const FEATURES = ['Air Purifying', 'Pet Friendly'];
const TAGS = ['Low Light', 'Bright Light', 'Pet Friendly', 'Air Purifying', 'Beginner Friendly'];
const STATUS_OPTIONS = [
  { value: 'all', label: 'All Orders' },
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'processing', label: 'Processing' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
];

export default function AdminDashboardPage() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();

  const [activeTab, setActiveTab] = useState('plants'); // 'plants' | 'orders'
  const [stats, setStats] = useState(null);
  const [alert, setAlert] = useState(null);

  // Plant Form State
  const [plantForm, setPlantForm] = useState({
    name: '',
    common_name: '',
    price: '',
    stock: 10,
    size: 'Medium',
    light_requirement: 'Low Light',
    feature: 'Air Purifying',
    primary_tag: 'Low Light',
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [submittingPlant, setSubmittingPlant] = useState(false);
  const [editingPlantId, setEditingPlantId] = useState(null);

  // Inventory State
  const [plants, setPlants] = useState([]);
  const [loadingPlants, setLoadingPlants] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Orders State
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const fileInputRef = useRef(null);
  const formCardRef = useRef(null);

  const isAdmin = user && (user.is_staff || user.is_superuser);

  // Load KPI Stats
  const loadStats = useCallback(async () => {
    try {
      const data = await getAdminStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to load stats:', err);
    }
  }, []);

  // Load Inventory
  const loadPlants = useCallback(async () => {
    setLoadingPlants(true);
    try {
      const res = await fetch('http://127.0.0.1:8000/api/plants/');
      if (res.ok) {
        const data = await res.json();
        setPlants(data);
      }
    } catch (err) {
      console.error('Failed to load plants:', err);
    } finally {
      setLoadingPlants(false);
    }
  }, []);

  // Load Orders
  const loadOrders = useCallback(async (filter, search) => {
    setLoadingOrders(true);
    try {
      const data = await getAdminOrders(filter, search);
      setOrders(data);
    } catch (err) {
      console.error('Failed to load admin orders:', err);
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    if (isAdmin) {
      loadStats();
      loadPlants();
      loadOrders(statusFilter, searchQuery);
    }
  }, [isAdmin, loadStats, loadPlants, loadOrders, statusFilter, searchQuery]);

  // Handle Plant Image Selection
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const removeImagePreview = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Start editing a plant
  const handleStartEdit = (plant) => {
    setEditingPlantId(plant.id);
    setPlantForm({
      name: plant.name || '',
      common_name: plant.common_name || '',
      price: plant.price || '',
      stock: plant.stock ?? 10,
      size: plant.size || 'Medium',
      light_requirement: plant.light_requirement || 'Low Light',
      feature: plant.feature || 'Air Purifying',
      primary_tag: plant.primary_tag || 'Low Light',
    });
    setImageFile(null);
    const existingImg = plant.image?.startsWith('http')
      ? plant.image
      : `http://127.0.0.1:8000${plant.image}`;
    setImagePreview(existingImg);
    formCardRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Cancel edit mode
  const handleCancelEdit = () => {
    setEditingPlantId(null);
    setPlantForm({
      name: '',
      common_name: '',
      price: '',
      stock: 10,
      size: 'Medium',
      light_requirement: 'Low Light',
      feature: 'Air Purifying',
      primary_tag: 'Low Light',
    });
    removeImagePreview();
  };

  // Submit New Plant or Update Existing Plant
  const handleAddPlant = async (e) => {
    e.preventDefault();
    if (!plantForm.name.trim() || !plantForm.price) {
      setAlert({ type: 'error', message: 'Please provide at least plant name and price.' });
      return;
    }

    setSubmittingPlant(true);
    setAlert(null);

    const formData = new FormData();
    formData.append('name', plantForm.name.trim());
    formData.append('common_name', plantForm.common_name.trim() || plantForm.name.trim());
    formData.append('price', plantForm.price);
    formData.append('stock', plantForm.stock ?? 10);
    formData.append('size', plantForm.size);
    formData.append('light_requirement', plantForm.light_requirement);
    formData.append('feature', plantForm.feature);
    formData.append('primary_tag', plantForm.primary_tag);

    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      if (editingPlantId) {
        const updatedPlant = await updatePlantProduct(editingPlantId, formData);
        setAlert({ type: 'success', message: `Plant "${updatedPlant.name}" updated successfully!` });
        handleCancelEdit();
        loadPlants();
        loadStats();
      } else {
        const newPlant = await createPlantProduct(formData);
        setAlert({ type: 'success', message: `Plant "${newPlant.name}" added successfully to the catalog!` });
        handleCancelEdit();
        loadPlants();
        loadStats();
      }
    } catch (err) {
      console.error('Failed to save plant:', err);
      const msg = err.response?.data?.error || err.response?.data?.name?.[0] || 'Failed to save plant. Please verify your inputs.';
      setAlert({ type: 'error', message: String(msg) });
    } finally {
      setSubmittingPlant(false);
    }
  };

  // Delete Plant
  const handleDeletePlant = async (plantId, plantName) => {
    if (!window.confirm(`Are you sure you want to remove "${plantName}" from the catalog?`)) {
      return;
    }

    setDeletingId(plantId);
    try {
      await deletePlantProduct(plantId);
      setAlert({ type: 'success', message: `Plant "${plantName}" removed from store.` });
      setPlants((prev) => prev.filter((p) => p.id !== plantId));
      loadStats();
    } catch (err) {
      console.error('Delete plant failed:', err);
      setAlert({ type: 'error', message: 'Failed to delete plant.' });
    } finally {
      setDeletingId(null);
    }
  };

  // Update Order Status
  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingOrderId(orderId);
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
      );
      setAlert({ type: 'success', message: `Order #${orderId} status updated to "${newStatus}".` });
      loadStats();
    } catch (err) {
      console.error('Update status failed:', err);
      setAlert({ type: 'error', message: 'Failed to update order status.' });
    } finally {
      setUpdatingOrderId(null);
    }
  };

  // Format INR currency
  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(val || 0);
  };

  // Access Guard
  if (authLoading) {
    return (
      <main className="admin-page">
        <div className="admin-container" style={{ textAlign: 'center', padding: '60px 0' }}>
          <p>Verifying admin credentials...</p>
        </div>
      </main>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return (
      <main className="admin-page">
        <div className="admin-access-denied">
          <span className="material-symbols-outlined admin-access-icon">admin_panel_settings</span>
          <h2>Admin Portal Access Required</h2>
          <p>
            You must be logged in as an administrator to manage plant catalog products and track customer orders.
          </p>
          <div style={{ marginBottom: '20px', fontSize: '0.88rem', color: '#6b7280' }}>
            <span>Sign in with the superuser account (e.g. <code>admin</code>)</span>
          </div>
          <Link to="/login" className="btn-admin-login">
            <span className="material-symbols-outlined">login</span>
            Sign in as Administrator
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-page">
      <div className="admin-container">
        {/* Header */}
        <header className="admin-header">
          <div className="admin-badge">
            <span className="material-symbols-outlined">shield_person</span>
            Verdant Store Operations Console
          </div>
          <div className="admin-title-row">
            <div>
              <h1 className="admin-title">Admin Management Portal</h1>
              <p className="admin-subtitle">
                Add catalog products, manage botanical inventory, and track customer orders in real time.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Link to="/shop" className="filter-chip-btn">
                <span className="material-symbols-outlined" style={{ verticalAlign: 'middle', fontSize: '1rem' }}>storefront</span>
                View Live Store
              </Link>
              <a href="http://127.0.0.1:8000/admin/" target="_blank" rel="noreferrer" className="filter-chip-btn">
                <span className="material-symbols-outlined" style={{ verticalAlign: 'middle', fontSize: '1rem' }}>open_in_new</span>
                Django Admin
              </a>
            </div>
          </div>
        </header>

        {/* Global Alert Notification */}
        {alert && (
          <div className={`admin-alert-banner ${alert.type}`}>
            <span className="material-symbols-outlined">
              {alert.type === 'success' ? 'check_circle' : 'error'}
            </span>
            <span>{alert.message}</span>
            <button
              type="button"
              style={{ marginLeft: 'auto', background: 'transparent', border: 'none', cursor: 'pointer' }}
              onClick={() => setAlert(null)}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>close</span>
            </button>
          </div>
        )}

        {/* KPI Overview Metrics */}
        {stats && (
          <section className="admin-kpis-grid">
            <div className="kpi-card">
              <div className="kpi-icon-wrap plants">
                <span className="material-symbols-outlined">potted_plant</span>
              </div>
              <div className="kpi-info">
                <span className="kpi-label">Active Catalog</span>
                <span className="kpi-value">{stats.total_plants} Plants</span>
              </div>
            </div>

            <div className="kpi-card">
              <div className="kpi-icon-wrap orders">
                <span className="material-symbols-outlined">receipt_long</span>
              </div>
              <div className="kpi-info">
                <span className="kpi-label">Total Orders</span>
                <span className="kpi-value">{stats.total_orders}</span>
              </div>
            </div>

            <div className="kpi-card">
              <div className="kpi-icon-wrap revenue">
                <span className="material-symbols-outlined">payments</span>
              </div>
              <div className="kpi-info">
                <span className="kpi-label">Store Revenue</span>
                <span className="kpi-value">{formatINR(stats.total_revenue)}</span>
              </div>
            </div>

            <div className="kpi-card">
              <div className="kpi-icon-wrap pending">
                <span className="material-symbols-outlined">pending_actions</span>
              </div>
              <div className="kpi-info">
                <span className="kpi-label">Fulfillment Queue</span>
                <span className="kpi-value">{stats.pending_orders} Pending</span>
              </div>
            </div>
          </section>
        )}

        {/* Navigation Tabs */}
        <div className="admin-tabs-nav">
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'plants' ? 'active' : ''}`}
            onClick={() => setActiveTab('plants')}
          >
            <span className="material-symbols-outlined">add_circle</span>
            Add & Manage Plants
            <span className="tab-badge">{plants.length}</span>
          </button>

          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <span className="material-symbols-outlined">local_shipping</span>
            Track Customer Orders
            {stats && stats.pending_orders > 0 && (
              <span className="tab-badge" style={{ backgroundColor: '#e65100' }}>
                {stats.pending_orders} pending
              </span>
            )}
          </button>
        </div>

        {/* TAB 1: ADD & MANAGE PLANTS */}
        {activeTab === 'plants' && (
          <section className="plants-admin-layout">
            {/* Left: Add or Edit Plant Form */}
            <div className="admin-card" ref={formCardRef}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <h2 className="admin-card-title" style={{ margin: 0 }}>
                  <span className="material-symbols-outlined">
                    {editingPlantId ? 'edit_note' : 'local_florist'}
                  </span>
                  {editingPlantId ? 'Edit Plant Details' : 'Add New Plant'}
                </h2>
                {editingPlantId && (
                  <span className="editing-pill">
                    Editing ID #{editingPlantId}
                  </span>
                )}
              </div>
              <p className="admin-card-subtitle">
                {editingPlantId
                  ? 'Update botanical info, adjust stock quantity, or upload a new photo.'
                  : 'Enter botanical details and upload a photo to add a product to the catalog.'}
              </p>

              <form onSubmit={handleAddPlant} className="plant-form">
                <div className="form-group">
                  <label className="form-label">Plant Display Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Fiddle Leaf Fig"
                    className="form-input"
                    value={plantForm.name}
                    onChange={(e) => setPlantForm({ ...plantForm, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Common / Botanical Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Ficus lyrata"
                    className="form-input"
                    value={plantForm.common_name}
                    onChange={(e) => setPlantForm({ ...plantForm, common_name: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Price (₹) *</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      placeholder="e.g. 599.00"
                      className="form-input"
                      value={plantForm.price}
                      onChange={(e) => setPlantForm({ ...plantForm, price: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Stock Quantity *</label>
                    <input
                      type="number"
                      min="0"
                      required
                      placeholder="e.g. 15"
                      className="form-input"
                      value={plantForm.stock}
                      onChange={(e) => setPlantForm({ ...plantForm, stock: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Size</label>
                    <select
                      className="form-select"
                      value={plantForm.size}
                      onChange={(e) => setPlantForm({ ...plantForm, size: e.target.value })}
                    >
                      {SIZES.map((sz) => (
                        <option key={sz} value={sz}>{sz}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Light Requirement</label>
                    <select
                      className="form-select"
                      value={plantForm.light_requirement}
                      onChange={(e) => setPlantForm({ ...plantForm, light_requirement: e.target.value })}
                    >
                      {LIGHTS.map((lt) => (
                        <option key={lt} value={lt}>{lt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Special Feature</label>
                    <select
                      className="form-select"
                      value={plantForm.feature}
                      onChange={(e) => setPlantForm({ ...plantForm, feature: e.target.value })}
                    >
                      {FEATURES.map((ft) => (
                        <option key={ft} value={ft}>{ft}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Primary Tag</label>
                    <select
                      className="form-select"
                      value={plantForm.primary_tag}
                      onChange={(e) => setPlantForm({ ...plantForm, primary_tag: e.target.value })}
                    >
                      {TAGS.map((tg) => (
                        <option key={tg} value={tg}>{tg}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Photo Upload Box */}
                <div className="form-group">
                  <label className="form-label">Plant Photo</label>
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleImageChange}
                  />

                  {imagePreview ? (
                    <div className="image-preview-wrap">
                      <img src={imagePreview} alt="Preview" className="image-preview-img" />
                      <button
                        type="button"
                        className="btn-remove-preview"
                        onClick={removeImagePreview}
                        title="Remove image"
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  ) : (
                    <div
                      className="image-upload-box"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <div className="upload-prompt">
                        <span className="material-symbols-outlined">add_photo_alternate</span>
                        <span>Click to choose plant photo</span>
                        <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>PNG, JPG or WebP</span>
                      </div>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="submit"
                    className="btn-submit-plant"
                    style={{ flex: 1 }}
                    disabled={submittingPlant}
                  >
                    <span className="material-symbols-outlined">
                      {submittingPlant ? 'hourglass_top' : editingPlantId ? 'check_circle' : 'add'}
                    </span>
                    {submittingPlant
                      ? 'Saving...'
                      : editingPlantId
                      ? 'Update Plant Product'
                      : 'Add Plant to Catalog'}
                  </button>
                  {editingPlantId && (
                    <button
                      type="button"
                      className="btn-cancel-edit"
                      onClick={handleCancelEdit}
                      disabled={submittingPlant}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Right: Existing Plants Inventory */}
            <div className="admin-card">
              <div className="inventory-header-row">
                <h2 className="admin-card-title">
                  <span className="material-symbols-outlined">inventory_2</span>
                  Catalog Inventory
                </h2>
                <span className="inventory-count">{plants.length} Products listed</span>
              </div>

              {loadingPlants ? (
                <p style={{ color: '#6b7280', padding: '20px 0' }}>Loading inventory...</p>
              ) : plants.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 0', color: '#6b7280' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: '2.5rem', color: '#cbd5e1' }}>park</span>
                  <p>No plants in the catalog yet. Use the form on the left to add your first plant!</p>
                </div>
              ) : (
                <div className="inventory-grid">
                  {plants.map((plant) => (
                    <div key={plant.id} className="plant-item-card">
                      <img
                        src={plant.image.startsWith('http') ? plant.image : `http://127.0.0.1:8000${plant.image}`}
                        alt={plant.name}
                        className="plant-item-thumb"
                        onError={(e) => {
                          e.target.src = '/samples/healthy_zz.png';
                        }}
                      />
                      <div className="plant-item-body">
                        <h3 className="plant-item-name">{plant.name}</h3>
                        <span className="plant-item-sub">{plant.common_name}</span>
                        <div className="plant-item-tags">
                          <span className="tag-badge">{plant.size}</span>
                          <span className="tag-badge">{plant.light_requirement}</span>
                          <span className={`tag-badge ${Number(plant.stock ?? 10) < 5 ? 'low-stock' : 'stock-ok'}`}>
                            📦 Stock: {plant.stock ?? 10}
                          </span>
                        </div>
                        <div className="plant-item-footer">
                          <span className="plant-item-price">{formatINR(plant.price)}</span>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <button
                              type="button"
                              className="btn-edit-plant"
                              onClick={() => handleStartEdit(plant)}
                              title="Edit plant details & stock"
                            >
                              <span className="material-symbols-outlined">edit</span>
                            </button>
                            <button
                              type="button"
                              className="btn-delete-plant"
                              onClick={() => handleDeletePlant(plant.id, plant.name)}
                              disabled={deletingId === plant.id}
                              title="Delete plant from catalog"
                            >
                              <span className="material-symbols-outlined">
                                {deletingId === plant.id ? 'hourglass_bottom' : 'delete'}
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* TAB 2: TRACK ORDERS */}
        {activeTab === 'orders' && (
          <section className="orders-admin-layout">
            {/* Filter & Search Bar */}
            <div className="orders-filter-bar">
              <div className="filter-chips-scroll">
                {STATUS_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className={`filter-chip-btn ${statusFilter === opt.value ? 'active' : ''}`}
                    onClick={() => setStatusFilter(opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="order-search-box">
                <span className="material-symbols-outlined">search</span>
                <input
                  type="text"
                  placeholder="Search by Order # or user..."
                  className="order-search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Orders List */}
            {loadingOrders ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: '#6b7280' }}>
                <p>Loading customer orders...</p>
              </div>
            ) : orders.length === 0 ? (
              <div className="admin-card" style={{ textAlign: 'center', padding: '60px 20px' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '3rem', color: '#9ca3af', marginBottom: '12px' }}>
                  receipt_long
                </span>
                <h3 style={{ margin: '0 0 6px 0', color: '#111827' }}>No Orders Found</h3>
                <p style={{ color: '#6b7280', margin: 0 }}>
                  No customer orders match the selected filter ({statusFilter}).
                </p>
              </div>
            ) : (
              <div className="orders-list">
                {orders.map((order) => {
                  const createdDate = new Date(order.created_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <div key={order.id} className="order-admin-card">
                      {/* Top Bar: Order ID, Date, and Status Selector */}
                      <div className="order-card-top">
                        <div className="order-id-group">
                          <span className="order-num">Order #{order.id}</span>
                          <span className="order-date-time">• {createdDate}</span>
                        </div>

                        <div className="order-status-ctrl">
                          <span style={{ fontSize: '0.82rem', color: '#6b7280', fontWeight: 600 }}>
                            Status:
                          </span>
                          <select
                            className={`status-dropdown ${order.status}`}
                            value={order.status}
                            disabled={updatingOrderId === order.id}
                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                          {updatingOrderId === order.id && (
                            <span style={{ fontSize: '0.78rem', color: '#2e7d32' }}>Updating...</span>
                          )}
                        </div>
                      </div>

                      {/* Body: Items, Customer, and Financial Summary */}
                      <div className="order-card-body">
                        {/* Items Column */}
                        <div className="order-detail-col">
                          <h4>Purchased Items ({order.items?.length || 0})</h4>
                          <ul className="order-items-list">
                            {order.items?.map((item, idx) => (
                              <li key={idx} className="order-item-row">
                                <span className="order-item-title">
                                  {item.product_name}
                                  <span className="order-item-qty">× {item.quantity}</span>
                                </span>
                                <span style={{ fontWeight: 600, color: '#374151' }}>
                                  {formatINR(Number(item.product_price) * item.quantity)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Customer & Shipping Column */}
                        <div className="order-detail-col">
                          <h4>Customer & Destination</h4>
                          <div className="order-customer-info">
                            <div className="order-customer-name">
                              {order.user_username || 'Customer'}
                            </div>
                            {order.user_email && (
                              <div className="order-customer-email">{order.user_email}</div>
                            )}
                            {order.shipping_address && (
                              <div style={{ marginTop: '6px', fontSize: '0.82rem', color: '#4b5563' }}>
                                <div>{order.shipping_address.name || order.shipping_address.full_name}</div>
                                <div>{order.shipping_address.address || order.shipping_address.street}</div>
                                <div>
                                  {[order.shipping_address.city, order.shipping_address.postal_code || order.shipping_address.pincode]
                                    .filter(Boolean)
                                    .join(' - ')}
                                </div>
                                {order.shipping_address.phone && (
                                  <div>📞 {order.shipping_address.phone}</div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Financial Totals Column */}
                        <div className="order-financial-col">
                          <span style={{ fontSize: '0.78rem', color: '#6b7280', textTransform: 'uppercase' }}>
                            Order Total
                          </span>
                          <span className="order-total-amount">{formatINR(order.total)}</span>
                          <span className="order-payment-badge">
                            Payment: {order.payment_method?.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
