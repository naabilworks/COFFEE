/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1600px',
    },
    extend: {
      colors: {
        espresso: '#2A1E17',
        charcoal: '#1C1C1C',
        beige: '#E8DFD3',
        cream: '#F7F3EC',
        ivory: '#FFFDF9',
        bronze: '#A47551',
        gold: '#C9A66B',
        stone: '#9C9284',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Manrope', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.25em',
        ultra: '0.35em',
      },
      maxWidth: {
        container: '1440px',
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(42, 30, 23, 0.04)',
        soft: '0 8px 30px rgba(42, 30, 23, 0.06)',
      },
      transitionDuration: {
        400: '400ms',
        600: '600ms',
        700: '700ms',
      },
      zIndex: {
        nav: '40',
        overlay: '50',
        modal: '60',
      },
    },
  },
  plugins: [],
};