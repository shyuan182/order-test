import { useState } from 'react';
import { Menu, CartListModal, OrderSentModal } from './components';
import { useCart } from './context/CartContext';

export default function App() {
  const { totalCount, totalAmount, submitOrder } = useCart();
  const [cartModalOpen, setCartModalOpen] = useState(false);
  const [orderSentModalOpen, setOrderSentModalOpen] = useState(false);

  const handleOpenCart = () => setCartModalOpen(true);
  const handleCloseCart = () => setCartModalOpen(false);

  const handleSubmitOrder = () => {
    submitOrder();
    setCartModalOpen(false);
    setOrderSentModalOpen(true);
  };

  const handleContinueOrdering = () => setOrderSentModalOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <div>
            <h1 className="logo">料理人</h1>
            <p className="tagline">義式餐廳 · 線上點餐</p>
          </div>
        </div>
      </header>

      <section className="promo-banner">
        <div className="promo-inner">
          <div className="promo-card">
            <span className="promo-title">線上點餐 享優惠</span>
            <span className="promo-sub">Thank You!</span>
          </div>
        </div>
      </section>

      <main className="main-content">
        <aside className="cart-panel">
          <div className="cart-header">
            <h2>購物車</h2>
            {totalCount > 0 && <span className="cart-count">{totalCount}</span>}
          </div>
          <div className="cart-summary">
            <p className="cart-empty">
              {totalCount === 0 ? '尚未選取餐點' : `共 ${totalCount} 件`}
            </p>
            <p className="cart-total">
              小計 <strong>NT$ {totalAmount.toLocaleString('zh-TW')}</strong>
            </p>
          </div>
          <button
            type="button"
            className="btn-checkout"
            disabled={totalCount === 0}
            onClick={totalCount > 0 ? handleOpenCart : undefined}
          >
            結帳
          </button>
        </aside>

        <Menu />
      </main>

      <footer className="site-footer">
        <p>虛擬義式餐廳 · 僅供瀏覽菜單</p>
      </footer>

      <CartListModal
        isOpen={cartModalOpen}
        onClose={handleCloseCart}
        onSubmit={handleSubmitOrder}
      />
      <OrderSentModal
        isOpen={orderSentModalOpen}
        onContinue={handleContinueOrdering}
      />
    </>
  );
}
