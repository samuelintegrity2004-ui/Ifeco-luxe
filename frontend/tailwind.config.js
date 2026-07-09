/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#171712',
        parchment: '#F3EFE6',
        moss: {
          DEFAULT: '#3F4A3A',
          dark: '#2A3327',
          light: '#5C6B55',
        },
        amber: {
          DEFAULT: '#B67A34',
          dark: '#8F5F27',
          light: '#D9A968',
        },
        bone: '#DAD3C2',
        rosedust: '#C99C8B',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Manrope', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
      boxShadow: {
        hairline: '0 0 0 1px rgba(23,23,18,0.08)',
        card: '0 1px 2px rgba(23,23,18,0.06), 0 12px 24px -12px rgba(23,23,18,0.12)',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
