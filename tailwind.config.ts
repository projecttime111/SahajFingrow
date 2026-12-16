import type { Config } from "tailwindcss";

// Brand tokens match the logo sheet: FinGrow Green, Sahaj Marigold, Ink, Lens Blue.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: "#FAFBF8", 2: "#F0F5F1" },
        ink: { DEFAULT: "#13212B", 2: "#44545F" },
        muted: "#7D8C85",
        green: { DEFAULT: "#0F7B5F", 2: "#0A5A45", light: "#3FC79A" },
        mint: "#E4F2EA",
        marigold: { DEFAULT: "#F2A23A", 2: "#9A5A06", soft: "#FDF1DE" },
        blue: { DEFAULT: "#2450A6", 2: "#1A3C7E", soft: "#EAF0FA" },
        forest: { DEFAULT: "#0B3B2E", 2: "#134C3B", ink: "#E4F2EA", muted: "#9FC2B3" },
        line: { DEFAULT: "#DCE5DF", 2: "#C9D6CE" },
      },
      fontFamily: {
        display: ["var(--font-sora)", "var(--font-deva)", "system-ui", "sans-serif"],
        body: ["var(--font-manrope)", "var(--font-deva)", "system-ui", "sans-serif"],
      },
      borderRadius: { card: "18px", "card-lg": "28px" },
      maxWidth: { site: "1240px" },
    },
  },
  plugins: [],
};

export default config;
