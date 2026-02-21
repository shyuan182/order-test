import { Menu } from './components';

export default function App() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <h1 className="logo">料理人</h1>
          <p className="tagline">義式餐廳 · 線上點餐</p>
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
            <span className="cart-count">0</span>
          </div>
          <div className="cart-summary">
            <p className="cart-empty">尚未選取餐點</p>
            <p className="cart-total">小計 <strong>NT$ 0</strong></p>
          </div>
          <button type="button" className="btn-checkout" disabled>
            結帳
          </button>
        </aside>

        <Menu />
      </main>

      <footer className="site-footer">
        <p>虛擬義式餐廳 · 僅供瀏覽菜單</p>
      </footer>
    </>
  );
}
