export const THEME_STORAGE_KEY = 'theme';

// Browser UI colour (address bar, status bar): the page background of each theme
export const THEME_COLORS = { light: '#eceff4', dark: '#0a0a0a' };

const themeColorSelector = 'meta[name="theme-color"]';

/**
 * The `theme-color` tags from `viewport` follow the OS theme through their
 * `media` attribute. Giving them all the active theme's colour makes the
 * browser UI follow the toggle instead.
 */
export function syncThemeColor(isDark: boolean) {
  const color = isDark ? THEME_COLORS.dark : THEME_COLORS.light;
  document
    .querySelectorAll(themeColorSelector)
    .forEach((meta) => meta.setAttribute('content', color));
}

// Runs in <head> before first paint, so the page never flashes the wrong theme.
// A stored value wins; otherwise the OS preference decides. The theme-color
// tags may not be parsed yet: `ThemeToggle` syncs them again on hydration.
export const themeInitScript = `(function(){var s=null;try{s=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}var d=s==="dark"||(s!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);document.querySelectorAll('${themeColorSelector}').forEach(function(m){m.setAttribute("content",d?"${THEME_COLORS.dark}":"${THEME_COLORS.light}")})})()`;
