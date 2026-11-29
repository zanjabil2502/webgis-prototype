/** @type {import('tailwindcss').Config} */
import defaultTheme from 'tailwindcss/defaultTheme'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        // ink = teks & tol, surface = dasar peta, primary = teal laut (batas wilayah, state aktif)
        ink: '#14213d',
        surface: '#e8edf0',
        primary: {
          50: '#eef8f9',
          100: '#d5eff1',
          200: '#a9dfe2',
          300: '#74c8ce',
          400: '#3eabb4',
          500: '#1b929c',
          600: '#11838d',
          700: '#0e7c86',
          800: '#0c626b',
          900: '#0a4a51',
        },
      },
      boxShadow: {
        float: '0 1px 2px rgb(20 33 61 / 0.08), 0 12px 32px -8px rgb(20 33 61 / 0.28)',
      },
    },
  },
  plugins: [],
}
