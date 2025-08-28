/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2C3E50', // Deep Blue-Grey
        secondary: '#7F8C8D', // Soft Grey
        accent: '#E6B325', // Muted Gold
        background: '#ECF0F1', // Light Grey/Off-White
        text: '#34495E', // Dark Blue-Grey for general text
        'text-light': '#F8F8F8', // For dark backgrounds
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Or any other clean sans-serif font
        serif: ['Merriweather', 'serif'], // Optional, for headings
      },
    },
  },
  plugins: [],
}