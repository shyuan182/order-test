import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { useMenuData } from '../hooks/useMenuData';
import { CATEGORY_ORDER } from '../constants/categories';

const MenuContext = createContext(null);

export function MenuProvider({ children }) {
  const { menuItems, loading, error } = useMenuData();
  const [selectedCategory, setSelectedCategoryState] = useState('全部');

  const setSelectedCategory = useCallback((category) => {
    setSelectedCategoryState(category);
  }, []);

  const value = useMemo(
    () => ({
      menuItems,
      loading,
      error,
      selectedCategory,
      setSelectedCategory,
      categoryOrder: CATEGORY_ORDER,
    }),
    [menuItems, loading, error, selectedCategory, setSelectedCategory]
  );

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

export function useMenuContext() {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error('useMenuContext must be used within MenuProvider');
  return ctx;
}
