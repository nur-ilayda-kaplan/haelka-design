/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx,md,mdx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "var(--background)",
        cream: "var(--surface)",
        warmGray: {
          50: "var(--background)",
          100: "var(--surface)",
          200: "var(--border)",
          300: "var(--muted)",
          400: "var(--muted)",
          500: "var(--text)",
        },
        clay: "var(--primary)",
      },
      fontFamily: {
        serif: ["var(--font-playfair-display)", "serif"],
        sans: ["var(--font-josefin-sans)", "sans-serif"],
      },
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  plugins: [require("@tailwindcss/typography")],
};
