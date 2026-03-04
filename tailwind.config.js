/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Badminton club professional theme
        navy: {
          DEFAULT: '#0A1F44',
          light: '#163064',
          dark: '#071731',
        },
        lime: {
          DEFAULT: '#7ED957',
          light: '#9BE57D',
          dark: '#5FB93A',
        },
        charcoal: {
          DEFAULT: '#0A1F44',
          dark: '#071731',
          light: '#163064',
        },
        electric: {
          DEFAULT: '#0A1F44',
          light: '#163064',
          dark: '#071731',
        },
        accent: {
          orange: '#7ED957',
          'orange-light': '#9BE57D',
          'orange-dark': '#5FB93A',
        },
        soft: {
          gray: '#6B7280',
          'gray-light': '#F5F7FA',
          'gray-dark': '#4B5563',
        }
      },
      borderRadius: {
        '2xl': '1rem',
      },
      transitionDuration: {
        '300': '300ms',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}
