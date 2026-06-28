import type { Config } from "tailwindcss";

/**
 * رنگ‌ها به CSS Variable متصل هستند تا سیستم تم (Theme System)
 * بتواند به‌صورت زنده از پنل ادمین آن‌ها را تغییر دهد.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "rgb(var(--color-primary) / <alpha-value>)",
        secondary: "rgb(var(--color-secondary) / <alpha-value>)",
        background: "rgb(var(--color-background) / <alpha-value>)",
        card: "rgb(var(--color-card) / <alpha-value>)",
        foreground: "rgb(var(--color-text) / <alpha-value>)",
        muted: "rgb(var(--color-text) / 0.6)",
        border: "rgb(var(--color-text) / 0.1)",
      },
      fontFamily: {
        sans: ["var(--font-family)", "Vazirmatn", "sans-serif"],
      },
      borderRadius: {
        theme: "var(--radius)",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, rgb(var(--color-primary)), rgb(var(--color-secondary)))",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgb(var(--color-primary) / 0.5)",
        "glow-lg": "0 0 80px -20px rgb(var(--color-primary) / 0.45)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
        float: "float 6s ease-in-out infinite",
        "gradient-pan": "gradient-pan 8s ease infinite",
      },
    },
  },
  plugins: [],
};

export default config;
