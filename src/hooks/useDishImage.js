import { useMemo } from 'react';
import { SAMPLE_FILES, SAMPLE_BASE } from '../constants/sampleImages';

/**
 * Hook: 取得單一餐點的圖片 URL（使用 public/data/sample 裡的 jpeg，依料號隨機分配、可重複）
 * @param {{ 料號?: string, 品名?: string }} item - 餐點資料
 * @returns {{ imageUrl: string, fallbackUrl: string }}
 */
export function useDishImage(item) {
  return useMemo(() => {
    if (!item) return { imageUrl: '', fallbackUrl: '' };
    const seed = (item.料號 || item.品名 || '').split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    const index = Math.abs(seed) % SAMPLE_FILES.length;
    const filename = SAMPLE_FILES[index];
    const imageUrl = `${SAMPLE_BASE}${encodeURIComponent(filename)}`;
    const fallbackSeed = encodeURIComponent(item.料號 || item.品名 || '');
    const fallbackUrl = `https://picsum.photos/seed/${fallbackSeed}/400/300`;
    return { imageUrl, fallbackUrl };
  }, [item?.料號, item?.品名]);
}
