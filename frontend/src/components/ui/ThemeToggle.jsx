import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    let savedTheme = null;
    try { savedTheme = localStorage.getItem('aurora-theme'); } catch { /* Storage can be disabled. */ }
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      try { localStorage.setItem('aurora-theme', 'light'); } catch { /* Keep this session's choice. */ }
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      try { localStorage.setItem('aurora-theme', 'dark'); } catch { /* Keep this session's choice. */ }
      setIsDark(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Alternar tema oscuro"
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#eef0f3] bg-white text-muted transition hover:bg-[#f5f6f8] hover:text-dark dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100"
      type="button"
    >
      {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
    </button>
  );
}
