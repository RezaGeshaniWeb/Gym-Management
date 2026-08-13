import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef8f3",
          100: "#d5efe3",
          200: "#aee0c9",
          300: "#7cc9aa",
          400: "#4aab88",
          500: "#2f8f6f",
          600: "#227359",
          700: "#1c5c49",
          800: "#184a3c",
          900: "#143d33",
        },
      },
      fontFamily: {
        sans: ["var(--font-app)", "Segoe UI", "Tahoma", "sans-serif"],
      },
      transitionProperty: {
        theme: "background-color, border-color, color, fill, stroke, box-shadow",
      },
    },
  },
  plugins: [],
};

export default config;
