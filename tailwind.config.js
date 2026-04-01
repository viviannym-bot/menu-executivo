/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        verde: {
          50:  '#f0f6f8',
          100: '#d9eaee',
          200: '#b0d2da',
          300: '#7ab2bf',
          400: '#3d8a9e',
          500: '#1a6478',
          600: '#144e5e',
          700: '#0f3a47',
        },
        laranja: {
          50:  '#fff1f1',
          100: '#ffdede',
          200: '#ffbdbd',
          300: '#ff8a8a',
          400: '#e63030',
          500: '#c01f1f',
        },
      },
      fontFamily: {
        serif: ['Barlow', 'Calibri', 'Arial', 'sans-serif'],
        sans: ['Barlow', 'Calibri', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
