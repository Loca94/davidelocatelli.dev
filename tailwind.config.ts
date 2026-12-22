import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const config = {
  future: {
    hoverOnlyWhenSupported: true,
  },
  darkMode: 'selector',
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: '',
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        '.stop-color-gray': {
          'stop-color': '#525252',
        },
        '.stop-color-emerald': {
          'stop-color': '#10B981',
        },
      });
    }),
  ],
} satisfies Config;

export default config;
