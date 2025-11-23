/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{svelte,js,ts}"
  ],
  theme: {
    extend: {
      colors: {
        pinkLight: "#FDC8E4",
        pinkSoft: "#F8A8D0",
        pinkDeep: "#E26BAA",
        darkBg: "#111827",
        cardBg: "#1E2337"
      }
    }
  },
  plugins: []
}
