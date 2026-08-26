/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        siteGold: {
          50: '#faf6ee',
          100: '#f5ebd4',
          200: '#ebd5a5',
          300: '#e0bf7b',
          400: '#d4aa63',
          500: '#bd914a', // اللون الرئيسي المطلوب #bd914a
          600: '#a3783a',
          700: '#875e2a',
          800: '#6c461d',
          900: '#4a2c0f',
        },
        siteRed: {
          500: '#c73212',
          600: '#ad2708', // اللون الأحمر المطلوب #ad2708
          700: '#8f1f05',
          800: '#701602',
        },
        darkNav: '#1e130a', // لون القائمة العلوية المميز وغير الشفاف
      },
      fontFamily: {
        kufi: ['"Noto Kufi Arabic"', '"Readex Pro"', '"Tajawal"', 'sans-serif'],
        sans: ['"Noto Kufi Arabic"', '"Readex Pro"', '"Tajawal"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
