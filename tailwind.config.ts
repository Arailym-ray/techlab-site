import type { Config } from 'tailwindcss';
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { navy: '#071C3B', teal: '#009DA8', brand: '#0075D4', sun: '#FFC400', mist: '#F4F7FA' },
      fontFamily: { head: ['var(--font-head)', 'sans-serif'], body: ['var(--font-body)', 'system-ui', 'sans-serif'] },
      maxWidth: { site: '1240px' },
    },
  },
  plugins: [],
} satisfies Config;
