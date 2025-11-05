import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cafeGold: "#D4AF37",
        cafeLime: "#9ACD32"
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #D4AF37 0%, #F4E4A6 50%, #D4AF37 100%)"
      },
      animation: {
        float: "float 6s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" }
        }
      },
      fontFamily: {
        sans: ["var(--font-vazirmatn)", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
