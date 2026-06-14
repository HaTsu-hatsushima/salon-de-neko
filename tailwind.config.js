/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        porcelain: "#F8F7F3",
        ivory: "#EFECE4",
        ink: "#1F1E1B",
        taupe: "#7B7468",
        gold: "#B89B5E",
        espresso: "#3A2F27",
        sage: "#A7AEA0"
      },
      fontFamily: {
        sans: [
          "Inter",
          "Noto Sans JP",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ],
        serif: [
          "Cormorant Garamond",
          "Noto Serif JP",
          "Georgia",
          "serif"
        ]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(44, 38, 34, 0.12)"
      }
    }
  },
  plugins: []
};
