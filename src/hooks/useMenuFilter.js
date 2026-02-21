import { useMemo } from 'react';
import { useMenuContext } from '../context/MenuContext';

function isVegetarian(item) {
  const tag = item.飲食標籤 || '';
  if (tag.includes('非素食')) return false;
  return tag.includes('蛋奶素') || tag.includes('全素') || tag.includes('純素');
}

/**
 * Hook: 依目前選取的分類篩選菜單品項（供 Menu 使用）
 * @returns {{ filteredItems: array }}
 */
export function useMenuFilter() {
  const { menuItems, selectedCategory } = useMenuContext();

  const filteredItems = useMemo(() => {
    if (selectedCategory === '全部') return menuItems;
    if (selectedCategory === '素食') return menuItems.filter(isVegetarian);
    if (selectedCategory === '套餐組合') return [];
    return menuItems.filter((item) => item.類別 === selectedCategory);
  }, [menuItems, selectedCategory]);

  return { filteredItems };
}
