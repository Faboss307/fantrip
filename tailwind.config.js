/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // FanTrip Markenfarben
        brand: {
          green: '#22c55e',
          dark: '#0f172a',
        },
      },
    },
  },
  plugins: [],
}
