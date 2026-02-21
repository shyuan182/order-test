import { useCart } from '../context/CartContext';

/**
 * 購物車清單彈窗：上方顯示上次結帳（灰字不可操作）、下方本次品項可 -/+、總計、送出
 * @param {{ isOpen: boolean, onClose: () => void, onSubmit: () => void }} props
 */
export function CartListModal({ isOpen, onClose, onSubmit }) {
  const { cartItems, sentOrder, addOrUpdate, totalCount, totalAmount } = useCart();

  if (!isOpen) return null;

  const handleDecrement = (entry) => {
    const next = Math.max(0, entry.quantity - 1);
    addOrUpdate(entry.item, next);
  };

  const handleIncrement = (entry) => {
    addOrUpdate(entry.item, entry.quantity + 1);
  };

  const isEmpty = totalCount === 0 && sentOrder.length === 0;

  return (
    <div
      className="cart-list-modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-list-modal-title"
    >
      <div className="cart-list-modal" onClick={(e) => e.stopPropagation()}>
        <h2 id="cart-list-modal-title" className="cart-list-modal-title">
          購物車清單
        </h2>

        {isEmpty ? (
          <p className="cart-list-empty">您的購物車是空的！</p>
        ) : (
          <>
            {sentOrder.length > 0 && (
              <section className="cart-list-sent" aria-label="已送出訂單">
                <h3 className="cart-list-section-title">已送出</h3>
                <ul className="cart-list cart-list--readonly">
                  {sentOrder.map((entry) => {
                    const price = Number(entry.item.價格TWD || 0);
                    const subtotal = price * entry.quantity;
                    return (
                      <li key={entry.item.料號} className="cart-list-item cart-list-item--sent">
                        <span className="cart-list-name">{entry.item.品名}</span>
                        <span className="cart-list-qty-static">× {entry.quantity}</span>
                        <span className="cart-list-subtotal cart-list-subtotal--muted">
                          NT$ {subtotal.toLocaleString('zh-TW')}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            {cartItems.length > 0 && (
              <section className="cart-list-current" aria-label="本次加點">
                {sentOrder.length > 0 && (
                  <h3 className="cart-list-section-title">本次加點</h3>
                )}
                <ul className="cart-list">
                  {cartItems.map((entry) => {
                    const qty = entry.quantity;
                    const price = Number(entry.item.價格TWD || 0);
                    const subtotal = price * qty;
                    const isZero = qty === 0;
                    return (
                      <li
                        key={entry.item.料號}
                        className={`cart-list-item ${isZero ? 'cart-list-item--struck' : ''}`}
                      >
                        <span className="cart-list-name">{entry.item.品名}</span>
                        <div className="cart-list-qty">
                          <button
                            type="button"
                            className="cart-list-btn"
                            onClick={() => handleDecrement(entry)}
                            aria-label="減少數量"
                          >
                            −
                          </button>
                          <span className="cart-list-num">{qty}</span>
                          <button
                            type="button"
                            className="cart-list-btn"
                            onClick={() => handleIncrement(entry)}
                            aria-label="增加數量"
                          >
                            +
                          </button>
                        </div>
                        <span className="cart-list-subtotal">
                          NT$ {subtotal.toLocaleString('zh-TW')}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <p className="cart-list-total">
                  總計 <strong>NT$ {totalAmount.toLocaleString('zh-TW')}</strong>
                </p>
              </section>
            )}

            {sentOrder.length > 0 && totalCount === 0 && (
              <p className="cart-list-empty-secondary">目前無加點</p>
            )}
          </>
        )}

        <div className="cart-list-actions">
          <button type="button" className="cart-list-close" onClick={onClose}>
            關閉
          </button>
          {totalCount > 0 && (
            <button type="button" className="cart-list-submit" onClick={onSubmit}>
              送出
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
