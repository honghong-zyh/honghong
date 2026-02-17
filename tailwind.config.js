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
        primary: '#FF4D6D',
        'primary-light': '#FFE4E9',
        'primary-bg': '#FFF0F3',
      },
    },
  },
  plugins: [],
}
