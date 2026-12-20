import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#0a0a0a',
          900: '#111111',
          800: '#1e1e1e',
          700: '#2a2a2a',
          600: '#363636',
          500: '#4a4a4a',
          400: '#5a5a5a',
          300: '#737373',
          200: '#8c8c8c',
          100: '#a3a3a3',
          50: '#f3f4f6',
        },
        emerald: {
          500: '#10b981',
          400: '#34d399',
          300: '#6ee7b7',
          200: '#bbf7d0',
          100: '#ecfdf5',
        },
        blue: {
          500: '#3b82f6',
          400: '#60a5fa',
          300: '#93c5fd',
        },
        amber: {
          500: '#f59e0b',
          400: '#fbbf24',
          300: '#fcd34d',
        },
        rose: {
          500: '#f87171',
          400: '#fca5a5',
          300: '#fda4a4',
        },
        indigo: {
          500: '#6366f1',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
