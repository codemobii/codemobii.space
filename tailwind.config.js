/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'grey-1': 'rgba(17, 17, 17, 1)',
        'grey-2': 'rgba(85, 85, 85, 1)',
        'grey-3': 'rgba(153, 153, 153, 1)',
        'grey-4': 'rgba(246, 246, 246, 1)',
      },
      fontFamily: {
        sans: ['Inter', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
