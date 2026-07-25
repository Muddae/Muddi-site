import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0C1016",
        surface: "#131820",
        body: "#CDCFD6",
        heading: "#F2F2F5",
        dim: "#5A6070",
        accent: "#FF6B35",
        "accent-hover": "#D4551F",
        success: "#2DD4A0",
        problem: "#F87171",
        action: "#5B9CF6",
        line: "#1E2430",
      },
      fontFamily: {
        display: ["var(--font-outfit)", "sans-serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
