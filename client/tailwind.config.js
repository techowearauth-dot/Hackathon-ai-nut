/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          lime: '#C4F042', // Soft electric lime
        },
        background: '#0a0a0a', // Deep gray
        card: '#141414',
      },
      borderRadius: {
        xl: '16px',
        '2xl': '24px',
      }
    },
  },
  plugins: [],
}
