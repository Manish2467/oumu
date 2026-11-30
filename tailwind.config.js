/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1b211f",
        forest: { DEFAULT: "#18221d", 2: "#151716" },
        cream: "#f2f0e9",
        paper: "#faf9f5",
        mist: "#e5e8e1",
        line: "#c8ccc5",
        lime: { DEFAULT: "#d9fb67", soft: "#ecfdb3" },
        olive: "#3F6212",
        moss: "#606965",
      },
      fontFamily: {
        sans: ['"DM Sans"', "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
        display: ["Manrope", '"DM Sans"', "sans-serif"],
        serif: ["Georgia", "serif"],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.2, 0.7, 0.2, 1)",
      },
    },
  },
  plugins: [],
};
