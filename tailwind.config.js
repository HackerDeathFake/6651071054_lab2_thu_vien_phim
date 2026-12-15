/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    // Đúng 3 breakpoint: <640 (mobile) · 640-1024 (tablet) · >1024 (desktop)
    screens: {
      sm: '640px',
      lg: '1025px',
    },
    extend: {
      colors: {
        // Màu chủ đạo: Emerald #059669 (C = 1)
        brand: {
          DEFAULT: '#059669',
          dark: '#047857',
          light: '#d1fae5',
        },
      },
    },
  },
  plugins: [],
}
