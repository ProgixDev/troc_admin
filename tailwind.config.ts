import type { Config } from "tailwindcss";

/**
 * Tokens mirror `AppColors` in the Flutter app (lib/splash_screen.dart) and the
 * marketing site, so the back-office can never drift from the product. Every
 * colour resolves through a CSS variable declared in app/globals.css — no hex
 * literal belongs in a component.
 */
const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* brand — used sparingly: active states, key CTAs, chart highlights */
        navy: "rgb(var(--brand-navy) / <alpha-value>)",
        "navy-dark": "rgb(var(--brand-navy-dark) / <alpha-value>)",
        blue: "rgb(var(--brand-blue) / <alpha-value>)",
        "blue-soft": "rgb(var(--brand-blue-soft) / <alpha-value>)",
        orange: "rgb(var(--brand-orange) / <alpha-value>)",
        "orange-dark": "rgb(var(--brand-orange-dark) / <alpha-value>)",
        "orange-soft": "rgb(var(--brand-orange-soft) / <alpha-value>)",

        /* surfaces — white ground, off-white panels */
        page: "rgb(var(--surface-page) / <alpha-value>)",
        panel: "rgb(var(--surface-panel) / <alpha-value>)",
        sunken: "rgb(var(--surface-sunken) / <alpha-value>)",
        skeleton: "rgb(var(--surface-skeleton) / <alpha-value>)",

        /* ink */
        ink: "rgb(var(--text-ink) / <alpha-value>)",
        muted: "rgb(var(--text-muted) / <alpha-value>)",
        faint: "rgb(var(--text-faint) / <alpha-value>)",

        /* semantic */
        positive: "rgb(var(--state-positive) / <alpha-value>)",
        negative: "rgb(var(--state-negative) / <alpha-value>)",
        warning: "rgb(var(--state-warning) / <alpha-value>)",

        hairline: "rgb(var(--hairline) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: "10px",
        DEFAULT: "12px",
        md: "14px",
        lg: "16px",
        xl: "20px",
        "2xl": "24px",
        "3xl": "28px",
      },
      boxShadow: {
        /* soft neutral elevation — never a harsh border */
        subtle: "0 1px 2px rgb(0 0 0 / 0.03), 0 8px 24px rgb(0 0 0 / 0.04)",
        lift: "0 2px 4px rgb(0 0 0 / 0.03), 0 16px 40px rgb(0 0 0 / 0.07)",
        pop: "0 24px 60px -20px rgb(12 34 68 / 0.22)",
        glass: "0 1px 0 rgb(255 255 255 / 0.6) inset, 0 10px 30px rgb(0 0 0 / 0.05)",
        brand: "0 8px 22px -8px rgb(var(--brand-navy) / 0.45)",
      },
      transitionTimingFunction: {
        brand: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        shimmer: {
          "100%": { backgroundPosition: "-200% 0" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(2.2)", opacity: "0" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
      },
      animation: {
        shimmer: "shimmer 1.5s linear infinite",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
