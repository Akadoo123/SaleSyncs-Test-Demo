import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#5B7CFA",
          green: "#9AD67A",
          purple: "#8B5CF6",
          cyan: "#38BDF8",
        },
        warning: "#F59E0B",
        danger: "#EF4444",
        success: "#22C55E",
        // Dark tokens
        "bg-dark": "#05070D",
        "bg-dark-soft": "#0B1020",
        "card-dark": "#101624",
        "card-dark-border": "#1F2A44",
        "text-dark": "#F8FAFC",
        "muted-dark": "#94A3B8",
        // Light tokens
        "bg-light": "#F8FAFC",
        "card-light": "#FFFFFF",
        "text-light": "#0F172A",
        "muted-light": "#64748B",
        "border-light": "#E2E8F0",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      backgroundImage: {
        "primary-gradient":
          "linear-gradient(135deg, #5B7CFA 0%, #8B5CF6 45%, #9AD67A 100%)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(91,124,250,0.25), 0 8px 30px rgba(91,124,250,0.15)",
        "glow-green": "0 0 0 1px rgba(154,214,122,0.25), 0 8px 30px rgba(154,214,122,0.15)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.4s ease-out",
        "pulse-soft": "pulse-soft 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
