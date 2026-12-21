/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ground: "var(--ground)",
        "ground-2": "var(--ground-2)",
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        "ink-3": "var(--ink-3)",
        seam: "var(--seam)",
        mustard: "var(--mustard)",
        brand: "var(--brand)",
        paper: "#ffffff",
      },
      fontFamily: {
        sans: ["var(--font-satoshi)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      spacing: { px5: "clamp(20px, 6vw, 96px)" },
      maxWidth: { page: "1440px" },
    },
  },
  plugins: [],
};
