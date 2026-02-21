import React, { createContext, useContext, useCallback, useMemo, useState } from 'react';

const CartContext = createContext(null);

/**
 * @typedef {Object} CartEntry
 * @property {Object} item - 菜單品項（含 料號, 品名, 價格TWD 等）
 * @property {number} quantity - 數量（可為 0，顯示刪除線仍可還原）
 */

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  /** 上一次送出的訂單（加點時顯示於清單上方、灰字、不可操作） */
  const [sentOrder, setSentOrder] = useState([]);

  const addOrUpdate = useCallback((item, quantity) => {
    if (!item?.料號) return;
    if (quantity < 0) return;
    setCartItems((prev) => {
      const idx = prev.findIndex((e) => e.item.料號 === item.料號);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { item: next[idx].item, quantity };
        return next;
      }
      return [...prev, { item, quantity }];
    });
  }, []);

  const submitOrder = useCallback(() => {
    setCartItems((prev) => {
      const toSend = prev.filter((e) => e.quantity > 0);
      setSentOrder(toSend);
      return [];
    });
  }, []);

  const totalCount = useMemo(
    () => cartItems.reduce((sum, e) => sum + e.quantity, 0),
    [cartItems]
  );

  const totalAmount = useMemo(
    () =>
      cartItems.reduce((sum, e) => sum + Number(e.item.價格TWD || 0) * e.quantity, 0),
    [cartItems]
  );

  const getQuantity = useCallback(
    (料號) => {
      const entry = cartItems.find((e) => e.item.料號 === 料號);
      return entry ? entry.quantity : 0;
    },
    [cartItems]
  );

  const value = useMemo(
    () => ({
      cartItems,
      sentOrder,
      addOrUpdate,
      getQuantity,
      submitOrder,
      totalCount,
      totalAmount,
    }),
    [cartItems, sentOrder, addOrUpdate, getQuantity, submitOrder, totalCount, totalAmount]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
