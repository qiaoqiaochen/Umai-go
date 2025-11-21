import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { CartContextType, CartItem } from '../types';

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartTotal, setCartTotal] = useState(0);

  // Calculate total whenever items change
  useEffect(() => {
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setCartTotal(total);
  }, [items]);

  const addToCart = (newItem: Omit<CartItem, 'uniqueId'>) => {
    setItems((prevItems) => {
      const uniqueId = Math.random().toString(36).substr(2, 9);
      return [...prevItems, { ...newItem, uniqueId }];
    });
    setIsCartOpen(true); // Open drawer when adding
  };

  const removeFromCart = (uniqueId: string) => {
    setItems((prevItems) => prevItems.filter(item => item.uniqueId !== uniqueId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const cartCount = items.length;

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      clearCart,
      isCartOpen,
      setIsCartOpen,
      cartTotal,
      cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};