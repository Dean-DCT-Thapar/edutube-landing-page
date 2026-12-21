/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // thapar.edu's own maroon, header grey and text colour
        maroon: { DEFAULT: "#640000", dark: "#4a0000" },
        mist: "#e3e3e3",
        ink: "#333333",
      },
      fontFamily: {
        sans: ["var(--font-roboto)", "Arial", "Helvetica", "sans-serif"],
      },
    },
  },
  plugins: [],
};
