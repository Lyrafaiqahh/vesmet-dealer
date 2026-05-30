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
        background: "var(--background)",
        foreground: "var(--foreground)",
        vesmet: {
          bg: '#F5F2EE',
          dark: '#1A1814',
          red: '#D63A2F',
          gray: '#8C8880',
        }
      },
      fontFamily: {
        bebas: ['var(--font-bebas)', 'sans-serif'],
        dmsans: ['var(--font-dmsans)', 'sans-serif'],
        playfair: ['var(--font-playfair)', 'serif'],
      },
      borderWidth: {
        '0.5': '0.5px',
      }
    },
  },
  plugins: [],
};
export default config;
