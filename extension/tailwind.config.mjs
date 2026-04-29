/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./popup.tsx",
    "./popup/**/*.tsx",
    "./contents/**/*.tsx",
    "./components/**/*.tsx"
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          dark: "#2d4a2b",
          sage: "#7d8471",
          olive: "#a4ac86",
          ivory: "#faf9f6"
        }
      }
    },
  },
  plugins: [],
}
