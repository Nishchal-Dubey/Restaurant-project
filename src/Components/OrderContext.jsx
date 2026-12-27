import React, {
  createContext,
  useContext,
  useState,
  useCallback
} from 'react';

import api from '../services/api';

const OrderContext = createContext(null);

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get logged-in user's orders
  const fetchMyOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get('/orders/my-orders');

      const userOrders = response.data.orders || [];

      setOrders(userOrders);

      return userOrders;
    } catch (err) {
      console.error('Fetch orders error:', err);

      const message =
        err.response?.data?.message || 'Unable to fetch orders';

      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Place a new order
  const addOrder = useCallback(async (orderData) => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.post('/orders', orderData);

      const newOrder = response.data.order;

      if (newOrder) {
        setOrders((previousOrders) => [
          newOrder,
          ...previousOrders
        ]);
      } else {
        await fetchMyOrders();
      }

      return response.data;
    } catch (err) {
      console.error('Place order error:', err);

      const message =
        err.response?.data?.message || 'Failed to place order';

      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchMyOrders]);

  // Clear orders when user logs out
  const clearOrders = useCallback(() => {
    setOrders([]);
    setError(null);
  }, []);

  return (
    <OrderContext.Provider
      value={{
        orders,
        loading,
        error,
        addOrder,
        fetchMyOrders,
        clearOrders
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error('useOrder must be used inside OrderProvider');
  }

  return context;
};