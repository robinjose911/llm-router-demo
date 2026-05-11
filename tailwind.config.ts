import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // AIGist24 primary
        blue: {
          DEFAULT: "#0057FF",
          dark: "#003087",
          light: "#E6F0FF",
        },
        azure: "#007BFF",
        cyan: {
          DEFAULT: "#00BFFF",
          bright: "#00F0FF",
        },
        // Neutrals
        ink: "#0B1220",
        gray: {
          100: "#F6F6F6",
          200: "#E5E9F0",
          300: "#D1D1D1",
          400: "#98A2B3",
          500: "#6B7585",
          700: "#475569",
          800: "#333333",
          900: "#1A2233",
        },
        // Accents
        yellow: "#FFC107",
        red: "#FF4D4F",
        green: "#16A34A",
      },
      fontFamily: {
        display: ["Sora", "system-ui", "-apple-system", "sans-serif"],
        sans: ["DM Sans", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        eyebrow: ["0.75rem", { lineHeight: "1.2", letterSpacing: "0.08em" }],
      },
      borderRadius: {
        md: "12px",
        lg: "16px",
        xl: "20px",
        "2xl": "24px",
      },
      boxShadow: {
        sm: "0 2px 8px rgba(11,18,32,0.06)",
        md: "0 8px 24px rgba(11,18,32,0.08)",
        lg: "0 20px 40px rgba(11,18,32,0.10)",
        xl: "0 30px 60px rgba(11,18,32,0.14)",
        brand: "0 12px 32px rgba(0,87,255,0.25)",
        glow: "0 0 24px rgba(0,240,255,0.45)",
        focus: "0 0 0 3px rgba(0,87,255,0.15)",
      },
      backgroundImage: {
        "grad-hero": "linear-gradient(135deg, #0057FF 0%, #003087 100%)",
        "grad-neural": "linear-gradient(90deg, #00F0FF 0%, #0057FF 100%)",
        "grad-underline": "linear-gradient(90deg, #007BFF, #00BFFF)",
        "grad-card-soft": "linear-gradient(180deg, #F6F6F6 0%, #FFFFFF 100%)",
      },
      transitionTimingFunction: {
        "out-brand": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        fadeInUp: "fadeInUp 600ms cubic-bezier(0.16, 1, 0.3, 1) both",
        float: "float 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
