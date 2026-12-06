/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './App.tsx', './index.tsx', './constants.tsx', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#D4AF37',
          ink: '#86681A',
        },
      },
      fontFamily: {
        sans: ['"Montserrat Variable"', 'Montserrat', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display Variable"', '"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
