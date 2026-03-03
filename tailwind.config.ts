import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ["var(--font-geist-mono)", "Geist Mono", "monospace"],
        serif: ["Instrument Serif", "serif"],
      },
      colors: {
        background: "#0a0a0a",
      },
    },
  },
  plugins: [],
};

export default config;
