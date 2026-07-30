import api from './axios';

export const getCart = async () => {
  const { data } = await api.get('/api/cart/');
  return data;
};

export const addToCart = async (productId, quantity = 1) => {
  const { data } = await api.post('/api/cart/add/', {
    product_id: productId,
    quantity,
  });
  return data;
};

export const updateCartItem = async (itemId, quantity) => {
  const { data } = await api.patch(`/api/cart/item/${itemId}/`, { quantity });
  return data;
};

export const removeCartItem = async (itemId) => {
  const { data } = await api.delete(`/api/cart/item/${itemId}/remove/`);
  return data;
};

export const createPaymentIntent = async () => {
  const { data } = await api.post('/api/create-payment-intent/');
  return data;
};

export const confirmPayment = async (paymentIntentId, shippingAddress) => {
  const { data } = await api.post('/api/confirm-payment/', {
    payment_intent_id: paymentIntentId,
    shipping_address: shippingAddress,
  });
  return data;
};

export const getOrders = async () => {
  const { data } = await api.get('/api/orders/');
  return data;
};

export const getOrder = async (orderId) => {
  const { data } = await api.get(`/api/orders/${orderId}/`);
  return data;
};
