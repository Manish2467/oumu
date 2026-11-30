/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#141a12",
        forest: { DEFAULT: "#1b2419", 2: "#232e20" },
        cream: "#f2f1ea",
        paper: "#fbfaf5",
        lime: { DEFAULT: "#d4f25a", soft: "#e6f7a6" },
        moss: "#6b7067",
      },
      fontFamily: {
        sans: ['"Inter Tight"', "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.2, 0.7, 0.2, 1)",
      },
    },
  },
  plugins: [],
};
