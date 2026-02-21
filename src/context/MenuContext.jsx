import { createContext, useContext, useState, useCallback } from 'react';
import { useMenuData } from '../hooks/useMenuData';

const MenuContext = createContext(null);

const CATEGORY_ORDER = [
  '前菜', '沙拉', '湯品', '義大利麵', '燉飯', '比薩', '帕里尼', '方餃', '主菜', '配菜', '飲品', '甜點',
];

export function MenuProvider({ children }) {
  const { menuItems, loading, error } = useMenuData();
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);

  const setCategory = useCallback((category) => {
    setSelectedCategory(category);
    setSelectedSubcategory(null);
  }, []);

  const value = {
    menuItems,
    loading,
    error,
    selectedCategory,
    setSelectedCategory: setCategory,
    selectedSubcategory,
    setSelectedSubcategory,
    categoryOrder: CATEGORY_ORDER,
  };

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

export function useMenuContext() {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error('useMenuContext must be used within MenuProvider');
  return ctx;
}
