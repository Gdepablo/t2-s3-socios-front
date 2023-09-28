/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        primary: '#283549',
        secondary: '#67B4C0',
        tertiary: '#F3F3F3',
      },
      fontFamily: {
        sans: ['Montserrat'],
      },
    },
    plugins: [],
  },
};
