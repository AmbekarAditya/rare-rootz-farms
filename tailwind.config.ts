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
        brand: {
          pink: "#FF52C1",
          pinkSoft: "#FC65C5",
          pinkPale: "#FFF0FA",
          black: "#0A0A0A",
          canvas: "#F6F6F6",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "flamingo-gradient": "linear-gradient(135deg, #FF52C1 0%, #FC65C5 100%)",
      },
      boxShadow: {
        brutal: "4px 4px 0px 0px #0A0A0A",
        "brutal-sm": "2px 2px 0px 0px #0A0A0A",
        "brutal-pink": "4px 4px 0px 0px #FF52C1",
      },
    },
  },
  plugins: [],
};

export default config;
