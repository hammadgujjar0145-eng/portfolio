/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#07080d", 900: "#0b0d14", 800: "#11141d", 700: "#1a1e2b" },
        azure: "#4f8cff",
        violet: "#8b6cff",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
      },
      boxShadow: { glow: "0 30px 80px -30px rgba(99,102,241,.45)" },
    },
  },
  plugins: [],
};
