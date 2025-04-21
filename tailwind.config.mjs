/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        blue: '#253990',
        grey: '#CCCCCC',
        copper: '#7B4E2D',
        gold: '#FFBF30'
      },
      fontFamily: {
        condensed: ['"Matiere Condensed"', 'sans-serif'],
        din: ['DIN', 'sans-serif'],
        body: ['"FT Regola Neue"', 'serif']
      }
    },
  },
  plugins: [],
} 