/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff7ed',  // Saffron/Orange tint
          100: '#ffedd5',
          400: '#fb923c',
          500: '#f97316', // Primary Saffron
          600: '#ea580c',
          900: '#7c2d12',
        }
      }
    },
  },
  plugins: [],
}
