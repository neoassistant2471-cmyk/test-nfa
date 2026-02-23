/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0088ff',
        sidebar: '#ffffff',
        'sidebar-text': '#525252',
        'sidebar-active': '#0088ff',
        'page-bg': '#f2f2f2',
        'card-bg': '#fdfdfd',
      },
    },
  },
  plugins: [],
}
