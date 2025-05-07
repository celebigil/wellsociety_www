/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        blue: '#253990',
        grey: '#CCCCCC',
        copper: '#7B4E2D',
        gold: '#FFBF30',
        beige: '#DDD3B9',
        cyan: '#E5EDEF',
        yellow: '#FFBF30',
      },
      fontFamily: {
        condensed: ['"Matiere Condensed"', 'sans-serif'],
        din: ['DIN', 'sans-serif'],
        body: ['"FT Regola Neue"', 'serif'],
      },
      fontSize: {
        hero: ['12rem', { lineHeight: 'normal', fontWeight: '300' }],
        h1: ['8.4rem', { lineHeight: 'normal', fontWeight: '300' }],
        h2: ['6.4rem', { lineHeight: 'normal', fontWeight: '300' }],
        h3: ['5.4rem', { lineHeight: 'normal', fontWeight: '300' }],
        h4: [
          '2.2rem',
          {
            lineHeight: 'normal',
            fontWeight: '500',
            textTransform: 'uppercase',
          },
        ],
        body: ['2.2rem', { lineHeight: 'normal', fontWeight: '300' }],
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
      },
    },
  },
  plugins: [],
};
