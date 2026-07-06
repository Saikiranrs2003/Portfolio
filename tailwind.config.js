/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF8F4',
        paper: '#F4F1EA',
        ink: '#232323',
        indigo: {
          DEFAULT: '#5B5FEF',
          soft: '#7B7FF0',
        },
        lavender: '#EDEBFB',
        skyline: '#EAF1FB',
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(91, 95, 239, 0.25)',
        card: '0 10px 30px -12px rgba(35, 35, 35, 0.12)',
      },
    },
  },
  plugins: [],
}
