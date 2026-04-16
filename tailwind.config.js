/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        comic: ['"Luckiest Guy"', '"Bangers"', 'cursive'],
      },
      backgroundImage: {
        'hero-pattern': "url('/PLACEHOLDER-hero-background.jpg')",
        'about-bg': "url('ChatGPT Image Feb 11, 2026, 02_47_26 PM.png')",
      },
    },
  },
  plugins: [],
}