/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lapis: {
          50: "#EEF3FB",
          100: "#DCE6F5",
          200: "#B9CCEA",
          300: "#8AABDC",
          400: "#5C86C6",
          500: "#3A66AF",
          600: "#2A4F94",
          700: "#1F3C74",
          800: "#16294F",
          900: "#0E1D3D",
          950: "#091229",
        },
        pyrite: {
          300: "#EFD795",
          400: "#E4C26A",
          500: "#C9A23B",
          600: "#8A6A1F",
          700: "#6B531A",
        },
        calcite: {
          50: "#FAF8F2",
          100: "#F4F1E9",
          200: "#E7E1D2",
          300: "#D5CDB8",
        },
        ink: "#16233F",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(9,18,41,.05), 0 16px 36px -18px rgba(9,18,41,.22)",
        lift: "0 24px 48px -20px rgba(9,18,41,.4)",
        gold: "0 12px 28px -12px rgba(201,162,59,.45)",
      },
      keyframes: {
        drift: {
          "0%": { transform: "scale(1.02) translate3d(0,0,0)" },
          "100%": { transform: "scale(1.08) translate3d(-1.2%, -1%, 0)" },
        },
        draw: {
          from: { strokeDashoffset: "1" },
          to: { strokeDashoffset: "0" },
        },
      },
      animation: {
        drift: "drift 26s ease-in-out infinite alternate",
        draw: "draw 2.6s cubic-bezier(.4,0,.2,1) .3s both",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [require("daisyui")],
};
