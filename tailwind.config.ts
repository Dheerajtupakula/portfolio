import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0a0c",
        surface: "#111114",
        elevated: "#17171b",
        line: "rgba(255,255,255,0.08)",
        ink: "#f5f5f7",
        muted: "#a1a1aa",
        subtle: "#71717a",
        accent: { DEFAULT: "#8b9cff", strong: "#a5b1ff", dim: "rgba(139,156,255,0.12)" },
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "SF Pro Display", "Inter", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 20px 40px -24px rgba(0,0,0,0.7)",
      },
    },
  },
  plugins: [],
};
export default config;
