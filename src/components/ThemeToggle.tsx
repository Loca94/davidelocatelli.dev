'use client';

import { useLayoutEffect } from 'react';
import { MoonIcon, SunIcon } from '@radix-ui/react-icons';
import { Button } from '@/components/ui/Button';
import { THEME_STORAGE_KEY, syncThemeColor } from '@/lib/theme';

const systemTheme = () => matchMedia('(prefers-color-scheme: dark)');

function readStoredTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

function applyTheme() {
  const stored = readStoredTheme();
  const isDark =
    stored === 'dark' || (stored !== 'light' && systemTheme().matches);
  document.documentElement.classList.toggle('dark', isDark);
  syncThemeColor(isDark);
}

function toggleTheme() {
  const isDark = !document.documentElement.classList.contains('dark');
  document.documentElement.classList.toggle('dark', isDark);
  syncThemeColor(isDark);

  try {
    // Choosing the OS theme clears the override, so the site follows the OS again.
    if (isDark === systemTheme().matches) {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    }
  } catch {
    // Storage is blocked: the choice still applies until the next page load.
  }
}

export function ThemeToggle() {
  // Re-applies the theme after React's dev remount resets <html>, then tracks OS changes.
  useLayoutEffect(() => {
    applyTheme();

    const media = systemTheme();
    media.addEventListener('change', applyTheme);
    return () => media.removeEventListener('change', applyTheme);
  }, []);

  // The icon swaps through CSS, so the server HTML matches whichever theme is active.
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label="Toggle colour theme"
      onClick={toggleTheme}
      className="-mr-2.5 text-neutral-600 focus-visible:ring-2 dark:text-neutral-400"
    >
      <SunIcon aria-hidden="true" className="hidden size-4 dark:block" />
      <MoonIcon aria-hidden="true" className="size-4 dark:hidden" />
    </Button>
  );
}
