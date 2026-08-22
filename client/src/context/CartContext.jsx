import { createContext, useState, useContext, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [itemCount, setItemCount] = useState(0);

  const refreshCartCount = async () => {
    if (!user) {
      setItemCount(0);
      return;
    }
    try {
      const { data } = await axiosInstance.get('/cart');
      const total = data.items.reduce((sum, item) => sum + item.quantity, 0);
      setItemCount(total);
    } catch (err) {
      setItemCount(0);
    }
  };

  useEffect(() => {
    refreshCartCount();
  }, [user]);

  return (
    <CartContext.Provider value={{ itemCount, refreshCartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);