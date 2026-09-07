import api from './axios';

/**
 * Fetches store overview statistics for the admin dashboard.
 */
export async function getAdminStats() {
  const { data } = await api.get('/api/admin/stats/');
  return data;
}

/**
 * Fetches all customer orders with optional status filter and search query.
 */
export async function getAdminOrders(status = 'all', search = '') {
  const params = new URLSearchParams();
  if (status && status !== 'all') params.append('status', status);
  if (search) params.append('search', search);

  const { data } = await api.get(`/api/admin/orders/?${params.toString()}`);
  return data;
}

/**
 * Updates the fulfillment status of an order.
 * @param {number} orderId
 * @param {string} newStatus ('pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled')
 */
export async function updateOrderStatus(orderId, newStatus) {
  const { data } = await api.patch(`/api/admin/orders/${orderId}/status/`, {
    status: newStatus,
  });
  return data;
}

/**
 * Creates a new plant product with image upload.
 * @param {FormData} formData
 */
export async function createPlantProduct(formData) {
  const { data } = await api.post('/api/plants/create/', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return data;
}

/**
 * Deletes a plant product by ID.
 * @param {number} plantId
 */
export async function deletePlantProduct(plantId) {
  const { data } = await api.delete(`/api/plants/${plantId}/delete/`);
  return data;
}

/**
 * Updates an existing plant product's details and/or stock.
 * @param {number} plantId
 * @param {FormData} formData
 */
export async function updatePlantProduct(plantId, formData) {
  const { data } = await api.patch(`/api/plants/${plantId}/update/`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return data;
}

export default {
  getAdminStats,
  getAdminOrders,
  updateOrderStatus,
  createPlantProduct,
  updatePlantProduct,
  deletePlantProduct,
};

