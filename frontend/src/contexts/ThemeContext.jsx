import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext(null);

export const ACCENT_COLORS = {
  blue: {
    name: 'Electric Blue',
    primary: '#3B82F6',
    gradient: 'from-blue-600 to-indigo-600',
    ring: 'focus:ring-blue-500',
    border: 'border-blue-500/30',
    glow: 'rgba(59, 130, 246, 0.35)',
    text: 'text-blue-400',
    bg: 'bg-blue-600',
    badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  },
  purple: {
    name: 'Purple Obsidian',
    primary: '#8B5CF6',
    gradient: 'from-purple-600 to-indigo-600',
    ring: 'focus:ring-purple-500',
    border: 'border-purple-500/30',
    glow: 'rgba(139, 92, 246, 0.35)',
    text: 'text-purple-400',
    bg: 'bg-purple-600',
    badge: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  },
  emerald: {
    name: 'Emerald Mint',
    primary: '#22C55E',
    gradient: 'from-emerald-600 to-teal-600',
    ring: 'focus:ring-emerald-500',
    border: 'border-emerald-500/30',
    glow: 'rgba(34, 197, 94, 0.35)',
    text: 'text-emerald-400',
    bg: 'bg-emerald-600',
    badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  },
  amber: {
    name: 'Amber Solar',
    primary: '#F59E0B',
    gradient: 'from-amber-600 to-orange-600',
    ring: 'focus:ring-amber-500',
    border: 'border-amber-500/30',
    glow: 'rgba(245, 158, 11, 0.35)',
    text: 'text-amber-400',
    bg: 'bg-amber-600',
    badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  },
  rose: {
    name: 'Crimson Rose',
    primary: '#F43F5E',
    gradient: 'from-rose-600 to-pink-600',
    ring: 'focus:ring-rose-500',
    border: 'border-rose-500/30',
    glow: 'rgba(244, 63, 94, 0.35)',
    text: 'text-rose-400',
    bg: 'bg-rose-600',
    badge: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  },
  cyan: {
    name: 'Cyber Cyan',
    primary: '#06B6D4',
    gradient: 'from-cyan-600 to-blue-600',
    ring: 'focus:ring-cyan-500',
    border: 'border-cyan-500/30',
    glow: 'rgba(6, 182, 212, 0.35)',
    text: 'text-cyan-400',
    bg: 'bg-cyan-600',
    badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  },
  indigo: {
    name: 'Indigo Neon',
    primary: '#6366F1',
    gradient: 'from-indigo-600 to-violet-600',
    ring: 'focus:ring-indigo-500',
    border: 'border-indigo-500/30',
    glow: 'rgba(99, 102, 241, 0.35)',
    text: 'text-indigo-400',
    bg: 'bg-indigo-600',
    badge: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  },
};

export const ThemeProvider = ({ children }) => {
  const [themeMode, setThemeMode] = useState(() => localStorage.getItem('app_theme_mode') || 'dark');
  const [accent, setAccent] = useState(() => localStorage.getItem('app_accent') || 'blue');
  const [customColor, setCustomColor] = useState(() => localStorage.getItem('app_custom_color') || '#EC4899');
  const [density, setDensity] = useState(() => localStorage.getItem('app_density') || 'comfortable');
  const [motion, setMotion] = useState(() => localStorage.getItem('app_motion') !== 'false');

  useEffect(() => {
    localStorage.setItem('app_theme_mode', themeMode);
    const root = document.documentElement;
    if (themeMode === 'dark' || (themeMode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [themeMode]);

  const activeAccent = accent === 'custom'
    ? {
        name: 'Custom Hex',
        primary: customColor,
        gradient: 'from-pink-600 to-purple-600',
        ring: 'focus:ring-pink-500',
        border: 'border-pink-500/30',
        glow: `${customColor}50`,
        text: 'text-pink-400',
        bg: 'bg-pink-600',
        badge: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
        isCustom: true,
      }
    : ACCENT_COLORS[accent] || ACCENT_COLORS.blue;

  useEffect(() => {
    localStorage.setItem('app_accent', accent);
    document.documentElement.setAttribute('data-accent', accent);
    document.documentElement.style.setProperty('--accent-primary', activeAccent.primary);
    document.documentElement.style.setProperty('--accent-glow', activeAccent.glow);
  }, [accent, activeAccent]);

  useEffect(() => {
    localStorage.setItem('app_custom_color', customColor);
  }, [customColor]);

  useEffect(() => {
    localStorage.setItem('app_density', density);
    document.documentElement.setAttribute('data-density', density);
  }, [density]);

  useEffect(() => {
    localStorage.setItem('app_motion', motion);
  }, [motion]);

  return (
    <ThemeContext.Provider
      value={{
        themeMode,
        setThemeMode,
        accent,
        setAccent,
        customColor,
        setCustomColor,
        accentConfig: activeAccent,
        density,
        setDensity,
        motion,
        setMotion,
      }}
    >
      <div className={`theme-${themeMode} density-${density} min-h-screen text-slate-100 bg-[#0F172A] transition-colors duration-300 font-sans`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
