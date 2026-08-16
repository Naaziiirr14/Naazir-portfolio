/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B0E14",
        surface: "#12161F",
        surface2: "#1A1F2B",
        border: "#232838",
        ink: "#E8EAED",
        muted: "#8B92A5",
        amber: "#FFB454",
        teal: "#7FDBCA",
        rose: "#F2777A",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
}

