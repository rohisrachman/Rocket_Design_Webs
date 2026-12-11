/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        rocket: {
          bg: "#f3f1ec",
          ink: "#121212",
          muted: "#68645f",
          purple: "#6B1FC8",
          lime: "#BFE31D",
          line: "rgba(18,18,18,0.1)"
        }
      },
      boxShadow: {
        soft: "0 20px 60px rgba(18, 18, 18, 0.12)",
        tight: "0 10px 30px rgba(18, 18, 18, 0.10)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
