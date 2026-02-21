import { useState, useEffect, useRef } from 'react';
import { useDishImage } from '../hooks/useDishImage';
import { useCartPopup } from '../hooks/useCartPopup';
import { CartPopup } from './CartPopup';

/**
 * 單一餐點卡片
 * @param {{ item: { 料號?: string, 類別?: string, 品名?: string, 描述?: string, 飲食標籤?: string, 辣度?: string, 價格TWD?: string } }} props
 */
export function Dish({ item }) {
  const addButtonRef = useRef(null);
  const { imageUrl, fallbackUrl } = useDishImage(item);
  const [src, setSrc] = useState(imageUrl);
  const popup = useCartPopup(item, {
    onClose: () => addButtonRef.current?.focus(),
  });

  useEffect(() => {
    setSrc(imageUrl);
  }, [imageUrl]);

  const handleImageError = () => {
    setSrc(fallbackUrl);
  };

  if (!item) return null;

  return (
    <article className="menu-card" data-id={item.料號 || ''}>
      <div className="menu-card-image-wrap">
        <img
          src={src}
          alt=""
          loading="lazy"
          onError={handleImageError}
        />
      </div>
      <div className="menu-card-body">
        <h3 className="menu-card-name">{item.品名 || ''}</h3>
        <p className="menu-card-desc">{item.描述 || ''}</p>
        <div className="menu-card-meta">
          <span className="menu-card-price">NT$ {item.價格TWD || '0'}</span>
          <button
            ref={addButtonRef}
            type="button"
            className="btn-add"
            onClick={popup.openModal}
          >
            加入購物車
          </button>
        </div>
      </div>

      <CartPopup item={item} popup={popup} />
    </article>
  );
}
