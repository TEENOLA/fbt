import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#F5EFE6",
        cta: "#D94E1F",
        heading: "#1A1A1A",
        accent: "#F2A93B",
        body: "#3D3D3D",
        ink: "#0F0D0B",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        body: ["'Manrope'", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(26,26,26,0.08)",
        lift: "0 22px 40px rgba(26,26,26,0.16)",
        cta: "0 10px 24px rgba(217,78,31,0.28)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        "scroll-left": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "scroll-left 28s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
