import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/pages/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#10211b",
        moss: "#175b49",
        mint: "#c7f36b",
        cream: "#f5f6ef",
        line: "#dce5dd",
      },
      fontFamily: { sans: ["var(--font-inter)", "Arial", "sans-serif"], display: ["var(--font-space)", "Arial", "sans-serif"] },
      boxShadow: { soft: "0 18px 50px rgba(20, 63, 49, .09)" },
    },
  },
  plugins: [],
};
export default config;
