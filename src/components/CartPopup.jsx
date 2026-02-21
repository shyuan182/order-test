import { useEffect, useRef } from 'react';

/**
 * 加入購物車彈窗（數量調整、確認、取消）
 * @param {Object} props
 * @param {{ isOpen: boolean, pendingQty: number, decrement: () => void, increment: () => void, confirm: () => void, cancel: () => void }} props.popup - useCartPopup 回傳的物件
 * @param {{ 料號?: string, 品名?: string, 價格TWD?: string }} props.item - 餐點品項
 */
export function CartPopup({ item, popup }) {
  const overlayRef = useRef(null);

  useEffect(() => {
    if (!popup.isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') popup.cancel();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [popup.isOpen, popup.cancel]);

  if (!popup.isOpen || !item) return null;

  const { pendingQty, decrement, increment, confirm, cancel } = popup;

  return (
    <div
      ref={overlayRef}
      className="dish-modal-overlay"
      onClick={(e) => e.target === e.currentTarget && cancel()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      aria-label="調整數量"
    >
      <div className="dish-modal" onClick={(e) => e.stopPropagation()}>
        <h3 id="dish-modal-title" className="dish-modal-title">
          {item.品名 || ''}
        </h3>
        <div className="dish-modal-qty">
          <button
            type="button"
            className="dish-modal-btn"
            onClick={decrement}
            aria-label="減少數量"
          >
            −
          </button>
          <span className="dish-modal-num">{pendingQty}</span>
          <button
            type="button"
            className="dish-modal-btn"
            onClick={increment}
            aria-label="增加數量"
          >
            +
          </button>
        </div>
        <p className="dish-modal-hint">
          {pendingQty === 0
            ? '數量為 0 將移除此品項'
            : `共 ${pendingQty} 份 · NT$ ${Number(item.價格TWD || 0) * pendingQty}`}
        </p>
        <div className="dish-modal-actions">
          <button
            type="button"
            className="dish-modal-cancel"
            onClick={cancel}
          >
            取消
          </button>
          <button
            type="button"
            className="dish-modal-confirm"
            onClick={confirm}
          >
            確認
          </button>
        </div>
      </div>
    </div>
  );
}
