import React, {
  createContext, useCallback, useContext, useEffect, useState,
} from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);
const CARTS_KEY = 'mlx_cart_by_account';

function canUseStorage() {
  return typeof window !== 'undefined' && Boolean(window.localStorage);
}

function readCarts() {
  if (!canUseStorage()) return {};
  try {
    const raw = window.localStorage.getItem(CARTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeCarts(value) {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(CARTS_KEY, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode failures in the prototype.
  }
}

export function CartProvider({ children }) {
  const { accountKey } = useAuth();
  const [itemsByAccount, setItemsByAccount] = useState(() => readCarts());
  const items = itemsByAccount[accountKey] || {};

  useEffect(() => {
    writeCarts(itemsByAccount);
  }, [itemsByAccount]);

  const addToCart = useCallback((product) => {
    setItemsByAccount(prev => {
      const current = prev[accountKey] || {};
      return {
        ...prev,
        [accountKey]: {
          ...current,
          [product.id]: {
            ...product,
            quantity: (current[product.id]?.quantity || 0) + 1,
          },
        },
      };
    });
  }, [accountKey]);

  const removeFromCart = useCallback((productId) => {
    setItemsByAccount(prev => {
      const current = prev[accountKey] || {};
      const next = { ...current };
      if ((next[productId]?.quantity || 0) > 1) {
        next[productId] = { ...next[productId], quantity: next[productId].quantity - 1 };
      } else {
        delete next[productId];
      }
      return { ...prev, [accountKey]: next };
    });
  }, [accountKey]);

  const clearCart = useCallback(() => {
    setItemsByAccount(prev => ({ ...prev, [accountKey]: {} }));
  }, [accountKey]);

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
        accountKey,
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
