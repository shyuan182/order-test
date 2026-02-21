import { useState, useEffect } from 'react';
import { parseCSV } from '../utils/csv';

const MENU_CSV_URL = '/data/menu.csv';

/**
 * Hook: 取得菜單資料（從 CSV 載入並解析）
 * @returns {{ menuItems: array, loading: boolean, error: string | null }}
 */
export function useMenuData() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(MENU_CSV_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('無法載入菜單');
        return res.text();
      })
      .then((text) => {
        setMenuItems(parseCSV(text));
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message || '無法載入菜單');
        setMenuItems([]);
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  return { menuItems, loading, error };
}
