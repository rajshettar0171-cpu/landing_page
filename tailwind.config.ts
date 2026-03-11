import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2d80a8",
          dark: "#1f5a7a",
          light: "#e8f4f9",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#F8FAFC",
          foreground: "#1a1a1a",
        },
        accent: {
          DEFAULT: "#d1ecf1",
          foreground: "#1a1a1a",
        },
        text: {
          dark: "#1a1a1a",
          light: "#64748B",
        },
        success: "#d4edda",
        successText: "#155724",
        warning: "#F59E0B",
        danger: "#EF4444",
        background: "#ffffff",
        card: {
          DEFAULT: "#ffffff",
          foreground: "#1a1a1a",
        },
        border: "#e0e0e0",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        heading: ["var(--font-heading)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 4px rgba(0,0,0,0.05)",
        card: "0 4px 12px rgba(0,0,0,0.05)",
        hover: "0 10px 20px rgba(0,0,0,0.1)",
      },
      borderRadius: {
        card: "8px",
        button: "6px",
      },
      height: {
        button: "44px",
        input: "44px",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.8s ease-out forwards",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
