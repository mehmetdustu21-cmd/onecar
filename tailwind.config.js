/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#0A0A0A",
          dark: "#141414",
          gold: "#D4AF37",
          goldDark: "#AA7C11",
          goldLight: "#F3E5AB",
          muted: "#8A8A8A"
        }
      }
    },
  },
  plugins: [],
}