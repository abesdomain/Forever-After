/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./context/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          10: "#F5F9F7",
          50: "#EBF3F0",
          100: "#D5E5E0",
        },
        blush: "#E89B9B",
        cream: "#FFFBF5",
        charcoal: "#2B2B2B",
        rose: {
          500: "#E89B9B",
          600: "#d97373",
        },
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        body: ["system-ui", "-apple-system", "sans-serif"],
      },
      fontSize: {
        sm: "14px",
      },
    },
  },
  plugins: [],
};
