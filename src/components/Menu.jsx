import { useMenuContext } from '../context/MenuContext';
import { useMenuFilter } from '../hooks/useMenuFilter';
import { Dish } from './Dish';

export function Menu() {
  const {
    loading,
    error,
    selectedCategory,
    setSelectedCategory,
    categoryOrder,
  } = useMenuContext();
  const { filteredItems } = useMenuFilter();

  return (
    <div className="menu-area">
      <div className="category-bar">
        <label className="filter-label">分類</label>
        <div className="category-tabs" role="tablist">
          <button
            type="button"
            className={`category-tab ${selectedCategory === '全部' ? 'active' : ''}`}
            data-category="全部"
            role="tab"
            onClick={() => setSelectedCategory('全部')}
          >
            全部
          </button>
          {categoryOrder.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`category-tab ${selectedCategory === cat ? 'active' : ''}`}
              data-category={cat}
              role="tab"
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
          <button
            type="button"
            className={`category-tab ${selectedCategory === '素食' ? 'active' : ''}`}
            data-category="素食"
            role="tab"
            onClick={() => setSelectedCategory('素食')}
          >
            素食
          </button>
        </div>
      </div>

      <div className="menu-grid" role="feed">
        {loading && (
          <div className="menu-loading" id="menu-loading">
            載入菜單中…
          </div>
        )}
        {error && (
          <div className="menu-empty">
            無法載入菜單，請確認 data/menu.csv 是否存在。
          </div>
        )}
        {!loading && !error && filteredItems.length === 0 && (
          <div className="menu-empty">此分類暫無餐點</div>
        )}
        {!loading && !error && filteredItems.length > 0 && filteredItems.map((item) => (
          <Dish key={item.料號} item={item} />
        ))}
      </div>
    </div>
  );
}
