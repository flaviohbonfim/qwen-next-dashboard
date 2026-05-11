import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        sidebar: "#1e293b",
        "sidebar-light": "#f8fafc",
        "sidebar-hover": "#334155",
        "sidebar-hover-light": "#e2e8f0",
        "sidebar-active": "#3b82f6",
      },
    },
  },
  plugins: [],
};
export default config;
