import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#080B1A",
        ink: "#101633",
        electric: "#2F7BFF",
        cyan: "#5BFFFF",
        purple: "#8A3DFF",
        pink: "#C74DFF",
        mist: "#F5F8FF"
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(47, 123, 255, 0.24)",
        card: "0 18px 45px rgba(8, 11, 26, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;