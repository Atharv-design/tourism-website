/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          light: '#FFF085',
          DEFAULT: '#F59E0B',
          dark: '#B45309',
          bright: '#FFD700',
        },
        offwhite: {
          50: '#FDFCF9',
          100: '#FAF8F5', // Soft ivory
          200: '#F4EFEA', // Warm linen
          300: '#ECE3DA',
          400: '#DECFC1',
          500: '#D1BDAC',
        },
        amberlight: {
          50: '#FFFDF5',
          100: '#FEF9E7',
          200: '#FEF0C7',
          300: '#FDE492',
          400: '#FCD34D',
          500: '#F59E0B', // Primary Warm Amber
          600: '#D97706', // Rich Deep Amber
          700: '#B45309',
          800: '#92400E',
        },
        warm: {
          50: '#FDFBF7',
          100: '#F7F3EE',
          200: '#EFE8E0',
          300: '#DFD3C4',
          400: '#C8B49E',
          500: '#9C856C',
          600: '#6E5D4B',
          700: '#4A3E32',
          800: '#2E261F',
          900: '#1C1713',
          950: '#0F0C0A',
        },
        safar: {
          offwhite: '#F8F4EC',
          amberLight: '#E7B15B',
          amberDeep: '#C58A35',
          textDark: '#30261F',
          darkBg: '#17130F',
        },
      },
      fontFamily: {
        cinzel: ['Cinzel', 'Times New Roman', 'serif'],
        display: ['Cinzel', 'Lora', 'Georgia', 'serif'],
        lora: ['Lora', 'Georgia', 'serif'],
        serif: ['Lora', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
