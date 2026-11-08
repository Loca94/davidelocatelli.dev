export const THEME_STORAGE_KEY = 'theme';

// Runs in <head> before first paint, so the page never flashes the wrong theme.
// A stored value wins; otherwise the OS preference decides.
export const themeInitScript = `(function(){var s=null;try{s=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}var d=s==="dark"||(s!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)})()`;
