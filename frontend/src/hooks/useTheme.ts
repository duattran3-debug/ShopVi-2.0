import { useCallback, useState } from 'react';

type Theme = 'light' | 'dark';

const read = (): Theme =>
  document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light';

/** Sáng/tối: áp lên <html data-bs-theme>; ghi nhớ trong localStorage (có thể không dùng được → bỏ qua). */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(read);
  const toggle = useCallback(() => {
    const next: Theme = read() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-bs-theme', next);
    try { localStorage.setItem('theme', next); } catch { /* chế độ riêng tư: bỏ qua */ }
    setTheme(next);
  }, []);
  return { theme, toggle };
}
