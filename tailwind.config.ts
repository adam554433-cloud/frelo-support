import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brown: "#1B0D02",
        cream: "#E5D5BF",
        "cream-light": "#FFFAF3",
        gold: "#B9923B",
        "gold-dark": "#9F7925",
        "gold-light": "#FFF79A",
        "shadow-gold": "#84600b",
      },
      fontFamily: {
        sans: ["Afacad", "system-ui", "sans-serif"],
        serif: ["Fraunces", "Georgia", "serif"],
      },
      borderRadius: {
        pill: "9999px",
      },
    },
  },
  plugins: [],
};

export default config;
