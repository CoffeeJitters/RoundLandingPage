import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)"]
      },
      colors: {
        primary: {
          DEFAULT: "#2563EB"
        },
        accent: {
          DEFAULT: "#F97316"
        }
      }
    }
  },
  plugins: []
};

export default config;


