import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A0B0F",
          2: "#14161D",
          3: "#1E212B",
        },
        paper: {
          DEFAULT: "#F6F4EE",
          2: "#ECE9DE",
        },
        brass: {
          DEFAULT: "#C6A15B",
          deep: "#A3813F",
          light: "#E2C48B",
        },
        steel: {
          DEFAULT: "#48599E",
          deep: "#333F76",
          bright: "#6577C4",
        },
        concrete: "#8B8C86",
      },
      fontFamily: {
        display: ["'Big Shoulders Display'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      maxWidth: {
        wrap: "1260px",
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(198,161,91,0.35)",
        "glow-steel": "0 0 40px -8px rgba(101,119,196,0.35)",
      },
      backgroundImage: {
        "mesh-ink":
          "radial-gradient(ellipse 70% 60% at 20% 0%, rgba(72,89,158,0.28), transparent 60%), radial-gradient(ellipse 60% 50% at 85% 20%, rgba(198,161,91,0.16), transparent 60%)",
      },
    },
  },
  plugins: [],
};

export default config;
