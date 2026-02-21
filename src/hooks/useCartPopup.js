import { useState, useCallback, useRef, useEffect } from 'react';
import { useCart } from '../context/CartContext';

/**
 * Hook: 加入購物車彈窗的狀態與操作
 * @param {{ 料號?: string, 品名?: string, 價格TWD?: string }} item - 餐點品項
 * @param {{ onClose?: () => void }} options - 彈窗關閉時回呼（可用於還原 focus）
 * @returns {{
 *   isOpen: boolean,
 *   openModal: () => void,
 *   pendingQty: number,
 *   decrement: () => void,
 *   increment: () => void,
 *   confirm: () => void,
 *   cancel: () => void,
 * }}
 */
export function useCartPopup(item, options = {}) {
  const { onClose } = options;
  const itemRef = useRef(item);
  itemRef.current = item;

  const [isOpen, setIsOpen] = useState(false);
  const [pendingQty, setPendingQty] = useState(1);
  const { addOrUpdate, getQuantity } = useCart();

  const openModal = useCallback(() => {
    const current = itemRef.current;
    if (!current?.料號) return;
    setPendingQty(getQuantity(current.料號) || 1);
    setIsOpen(true);
  }, [getQuantity]);

  const closeAndNotify = useCallback(() => {
    setIsOpen(false);
    onClose?.();
  }, [onClose]);

  const decrement = useCallback(() => {
    setPendingQty((prev) => {
      const next = Math.max(0, prev - 1);
      addOrUpdate(itemRef.current, next);
      return next;
    });
  }, [addOrUpdate]);

  const increment = useCallback(() => {
    setPendingQty((prev) => {
      const next = prev + 1;
      addOrUpdate(itemRef.current, next);
      return next;
    });
  }, [addOrUpdate]);

  const confirm = useCallback(() => {
    addOrUpdate(itemRef.current, pendingQty);
    closeAndNotify();
  }, [pendingQty, addOrUpdate, closeAndNotify]);

  const cancel = useCallback(() => {
    closeAndNotify();
  }, [closeAndNotify]);

  return {
    isOpen,
    openModal,
    pendingQty,
    decrement,
    increment,
    confirm,
    cancel,
  };
}
