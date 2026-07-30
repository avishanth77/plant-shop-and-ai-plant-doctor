import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getCart, addToCart, updateCartItem, removeCartItem } from '../api/orders';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { isAuthenticated } = useAuth();

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(null);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await getCart();
      setCart(data);
    } catch (err) {
      setError('Failed to load cart.');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addItem = useCallback(async (productId, quantity = 1) => {
    setError(null);
    try {
      const data = await addToCart(productId, quantity);
      setCart(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add item.');
    }
  }, []);

  const updateQuantity = useCallback(async (itemId, quantity) => {
    setError(null);
    try {
      const data = await updateCartItem(itemId, quantity);
      setCart(data);
    } catch (err) {
      setError('Failed to update quantity.');
    }
  }, []);

  const removeItem = useCallback(async (itemId) => {
    setError(null);
    try {
      const data = await removeCartItem(itemId);
      setCart(data);
    } catch (err) {
      setError('Failed to remove item.');
    }
  }, []);

  const items = cart?.items || [];
  const subtotal = items.reduce((sum, item) => sum + parseFloat(item.subtotal || 0), 0);
  const shipping = subtotal >= 500 ? 0 : 49;
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        items,
        loading,
        error,
        itemCount,
        subtotal,
        shipping,
        tax,
        total,
        addItem,
        updateQuantity,
        removeItem,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
