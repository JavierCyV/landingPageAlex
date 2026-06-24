/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: '#1E3A5F',
        'navy-dark': '#152d58',
        'navy-light': '#2A4F7E',
        accent: '#2563EB',
        'wa-green': '#25D366',
        'wa-dark': '#1ea952',
      },
    },
  },
  plugins: [],
}
