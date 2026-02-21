import { useMenuContext } from '../context/MenuContext';
import { useMenuFilter } from '../hooks/useMenuFilter';
import { Dish } from './Dish';

export function Menu() {
  const {
    loading,
    error,
    selectedCategory,
    setSelectedCategory,
    selectedSubcategory,
    setSelectedSubcategory,
    categoryOrder,
  } = useMenuContext();
  const { filteredItems } = useMenuFilter();

  const showSubcategory = selectedCategory === '套餐組合';
  const subOptions = ['單人套餐', '雙人套餐', '三人套餐', '四人套餐'];

  const emptyMessage =
    selectedCategory === '套餐組合' ? '套餐組合敬請期待' : '此分類暫無餐點';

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
          <button
            type="button"
            className={`category-tab ${selectedCategory === '套餐組合' ? 'active' : ''}`}
            data-category="套餐組合"
            role="tab"
            onClick={() => setSelectedCategory('套餐組合')}
          >
            套餐組合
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
        <div
          className={`subcategory-tabs ${showSubcategory ? '' : 'subcategory-hidden'}`}
          id="subcategory-tabs"
          aria-hidden={!showSubcategory}
        >
          {subOptions.map((sub) => (
            <button
              key={sub}
              type="button"
              className={`subcategory-tab ${selectedSubcategory === sub ? 'active' : ''}`}
              data-sub={sub}
              onClick={() => setSelectedSubcategory(sub)}
            >
              {sub}
            </button>
          ))}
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
          <div className="menu-empty">{emptyMessage}</div>
        )}
        {!loading && !error && filteredItems.length > 0 && filteredItems.map((item) => (
          <Dish key={item.料號 || item.品名} item={item} />
        ))}
      </div>
    </div>
  );
}
