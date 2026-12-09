/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Playfair Display", "serif"],
      },
      colors: {
        paper: "#fbf3ed",
        ink: "#4d3938",
        rosewood: "#9d666b",
        blush: "#efd8d3",
      },
    },
  },
  plugins: [],
};