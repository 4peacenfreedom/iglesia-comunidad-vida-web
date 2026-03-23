/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta principal de la iglesia
        verde: {
          50:  '#f0f7f2',
          100: '#d9ede0',
          200: '#b3dbc2',
          300: '#7dbf99',
          400: '#4a9e6d',
          500: '#2d7a4f',
          600: '#1a5c2e', // Verde oscuro principal
          700: '#164d26',
          800: '#123d1e',
          900: '#0d2e16',
          950: '#071809',
        },
        dorado: {
          50:  '#fdf8ed',
          100: '#f9efd0',
          200: '#f3dca0',
          300: '#ecc368',
          400: '#e5aa3b',
          500: '#c9922a', // Dorado principal
          600: '#b07820',
          700: '#8d5c1b',
          800: '#724a1c',
          900: '#5e3d1a',
          950: '#351f0b',
        },
        crema: {
          50:  '#fdfaf4',
          100: '#faf3e0',
          200: '#f5e8c0',
          300: '#edd898',
          400: '#e4c46d',
          500: '#d9b04a',
          DEFAULT: '#faf3e0', // Crema base para fondos cálidos
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Lato', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      backgroundImage: {
        'texture-crema': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9922a' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      screens: {
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
}
