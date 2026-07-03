import { useState, useEffect } from 'react';

const themes = [
  {
    key: '',
    label: 'Dark Blue',
    gradient: 'linear-gradient(135deg,#131c45,#6f7bf7)',
  },
  {
    key: 'theme-light',
    label: 'Minimal Light',
    gradient: 'linear-gradient(135deg,#e0d8c8,#b0a890)',
  },
];

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => localStorage.getItem('hub-theme') || '');

  useEffect(() => {
    if (theme) {
      document.body.className = theme;
      localStorage.setItem('hub-theme', theme);
    } else {
      document.body.className = '';
      localStorage.removeItem('hub-theme');
    }
  }, [theme]);

  const isLight = theme === 'theme-light';

  return (
    <div
      className="fixed top-5 right-5 z-10 flex gap-1.5 p-1.5 rounded-full"
      style={{
        background: isLight ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.055)',
        border: `1px solid ${isLight ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.14)'}`,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
      role="group"
      aria-label="Switch theme"
    >
      {themes.map((t) => (
        <button
          key={t.key}
          title={t.label}
          aria-label={t.label + ' theme'}
          onClick={() => setTheme(t.key)}
          className={`w-[26px] h-[26px] rounded-full border-2 transition-all duration-200 hover:scale-[1.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
            theme === t.key ? 'border-white scale-[1.08]' : 'border-transparent opacity-75 hover:opacity-100'
          }`}
          style={{ background: t.gradient }}
        />
      ))}
    </div>
  );
}