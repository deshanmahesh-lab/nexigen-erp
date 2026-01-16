/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Dark mode පාලනය සඳහා
  theme: {
    extend: {
      colors: {
        primary: '#2563eb', // Nexigen Brand Color
      }
    },
  },
  plugins: [],
}