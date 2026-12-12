/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        civic: {
          teal: '#0F766E',
          green: '#15803D',
          bg: '#F8FAFC',
          surface: '#FFFFFF',
          ink: '#0F172A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans', 'Noto Sans Malayalam', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
