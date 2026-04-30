/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#9B2226',
          600: '#831D21',
          700: '#6B1518',
          800: '#4A0E10',
          900: '#2D0809',
        },
        accent: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#CA8A04',
          600: '#A16207',
          700: '#854D0E',
          800: '#713F12',
          900: '#422006',
        },
        cream: {
          50: '#FFFCF7',
          100: '#FFF8F0',
          200: '#FFF0DB',
          300: '#FFE4B8',
        },
        dark: {
          DEFAULT: '#1A0F0A',
          light: '#2D1F16',
          lighter: '#3D2E22',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}