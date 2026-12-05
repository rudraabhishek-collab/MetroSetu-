/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          canvas: 'var(--color-surface-canvas)',
          card: 'var(--color-surface-card)',
          subtle: 'var(--color-surface-subtle)',
        },
        metro: {
          pink: {
            DEFAULT: '#D81B60',
            dark: '#AD1457',
            tint: '#FCE4EC',
          },
          purple: {
            DEFAULT: '#6A1B9A',
            dark: '#4A148C',
            tint: '#F3E5F5',
          },
          aqua: {
            DEFAULT: '#00838F',
            dark: '#005662',
            tint: '#E0F7FA',
          },
        },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Devanagari', 'system-ui', 'sans-serif'],
        devanagari: ['Noto Sans Devanagari', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
        control: 'var(--radius-control)',
      },
    },
  },
  plugins: [],
};
