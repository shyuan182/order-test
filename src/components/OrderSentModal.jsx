/**
 * 訂單已送出提示彈窗
 * @param {{ isOpen: boolean, onContinue: () => void }} props
 */
export function OrderSentModal({ isOpen, onContinue }) {
  if (!isOpen) return null;

  return (
    <div
      className="order-sent-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-sent-title"
    >
      <div className="order-sent-modal">
        <h2 id="order-sent-title" className="order-sent-title">
          訂單已送出，正在為您準備餐點當中...
        </h2>
        <button
          type="button"
          className="order-sent-continue"
          onClick={onContinue}
        >
          繼續點餐
        </button>
      </div>
    </div>
  );
}
