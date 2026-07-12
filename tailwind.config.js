/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cream-paper': '#fdfbf9',
        'charcoal': '#171717',
        'cocoa-ink': '#2b1a07',
        'true-black': '#000000',
        'dew-drop': '#f7efe9',
        'marker-orange': '#ff6f1e',
        'burnt-sienna': '#ce500a',
        'sky-sticker': '#3b82f6',
        'bubblegum-sticker': '#ff66cf',
        'sprout-sticker': '#22c55e',
        'shadow-mist': '#bebcbb',
        'pastel-green-light': '#f5f7f4',
        'pastel-green-base': '#eef2ed',
        'pastel-green-dark': '#dce3da',
      },
      fontFamily: {
        gelica: ['DM Serif Display', 'ui-serif', 'Georgia', 'serif'],
        geist: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        hand: ['Gochi Hand', 'cursive'],
      },
      boxShadow: {
        'lg': 'rgba(0, 0, 0, 0.06) 0px 2px 20px 0px',
        'subtle': 'rgba(0, 0, 0, 0.25) 0px 1px 2px 0px',
      }
    },
  },
  plugins: [],
}

