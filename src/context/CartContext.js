import React, { createContext, useContext, useState, useCallback } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState({});

  const addToCart = useCallback((product) => {
    setItems(prev => ({
      ...prev,
      [product.id]: {
        ...product,
        quantity: (prev[product.id]?.quantity || 0) + 1,
      },
    }));
  }, []);

  const removeFromCart = useCallback((productId) => {
    setItems(prev => {
      const next = { ...prev };
      if ((next[productId]?.quantity || 0) > 1) {
        next[productId] = { ...next[productId], quantity: next[productId].quantity - 1 };
      } else {
        delete next[productId];
      }
      return next;
    });
  }, []);

  const clearCart = useCallback(() => setItems({}), []);

  const getQuantity = useCallback(
    (productId) => items[productId]?.quantity || 0,
    [items]
  );

  const getTotalCount = useCallback(
    () => Object.values(items).reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const getTotalPrice = useCallback(
    () => Object.values(items).reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems: Object.values(items),
        addToCart,
        removeFromCart,
        clearCart,
        getQuantity,
        getTotalCount,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
