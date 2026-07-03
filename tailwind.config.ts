import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#f2f8ed",
        accent: "#d9c7a0",
        cream: "#fffdf8",
      },
      fontFamily: {
        sans: ["Pretendard", "-apple-system", "sans-serif"],
        serif: ["var(--font-cormorant)", "serif"],
        mono: ["var(--font-space-mono)", "monospace"],
        script: ["var(--font-script)", "cursive"],
      },
      maxWidth: {
        mobile: "480px",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        petalFall: {
          "0%": { transform: "translateY(-10vh) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "1" },
          "100%": { transform: "translateY(110vh) rotate(360deg)", opacity: "0.2" },
        },
        ribbonReveal: {
          "0%": { transform: "scaleY(1)" },
          "100%": { transform: "scaleY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        fadeInUp: "fadeInUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        petalFall: "petalFall linear forwards",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
