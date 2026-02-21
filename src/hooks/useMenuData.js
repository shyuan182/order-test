import { useState, useEffect } from 'react';

const MENU_CSV_URL = '/data/menu.csv';

function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      inQuotes = !inQuotes;
    } else if (c === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += c;
    }
  }
  result.push(current);
  return result;
}

function parseCSV(text) {
  const raw = text.replace(/^\uFEFF/, '').trim();
  const lines = raw.split(/\r?\n/);
  if (lines.length < 2) return [];
  const headers = lines[0].split(',').map((h) => h.trim());
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    const row = {};
    headers.forEach((h, j) => {
      row[h] = (values[j] || '').trim();
    });
    rows.push(row);
  }
  return rows;
}

/**
 * Hook: 取得菜單資料（從 CSV 載入並解析）
 * @returns {{ menuItems: array, loading: boolean, error: string | null }}
 */
export function useMenuData() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(MENU_CSV_URL)
      .then((res) => {
        if (!res.ok) throw new Error('無法載入菜單');
        return res.text();
      })
      .then((text) => {
        setMenuItems(parseCSV(text));
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || '無法載入菜單');
        setMenuItems([]);
        setLoading(false);
      });
  }, []);

  return { menuItems, loading, error };
}
