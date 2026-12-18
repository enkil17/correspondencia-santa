import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        noche: {
          950: "#091526",
          800: "#152C4E",
        },
        carmesi: {
          500: "#EF4444",
          600: "#DC2626",
          700: "#B91C1C",
          800: "#991B1B",
        },
        pino: {
          600: "#16A34A",
          700: "#15803D",
          800: "#166534",
        },
        dorado: {
          200: "#FDE68A",
          400: "#FACC15",
          500: "#EAB308",
          600: "#CA8A04",
          700: "#A16207",
        },
      },
      fontFamily: {
        serif: [
          "Georgia",
          "Cambria",
          '"Times New Roman"',
          "Times",
          "serif",
        ],
        manuscrita: [
          '"Segoe Script"',
          '"Bradley Hand"',
          '"Lucida Handwriting"',
          '"Apple Chancery"',
          '"URW Chancery L"',
          "cursive",
        ],
        sans: [
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        tarjeta:
          "0 24px 55px -12px rgba(4, 10, 22, 0.65), 0 8px 20px -6px rgba(4, 10, 22, 0.45)",
        postal:
          "0 16px 36px -10px rgba(9, 21, 38, 0.25), 0 4px 12px -4px rgba(9, 21, 38, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
