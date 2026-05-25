import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1b1c12",
        paper: "#fbfae9",
        "paper-dim": "#f0efde",
        "paper-muted": "#e4e3d2",
        "panel-white": "#fffef5",
        "panel-cream": "#f6f4e3",
        "neon": "#ccff00",
        "neon-dark": "#506600",
        "neon-dim": "#abd600",
        "muted-ink": "#444933",
        "outline-olive": "#747a60",
        "line-soft": "#c4c9ac",
        ember: "#ff6b1a",
      },
      fontFamily: {
        display: ["Bricolage Grotesque", "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        hard: "5px 5px 0 0 #1b1c12",
        "hard-lg": "9px 9px 0 0 #1b1c12",
        "hard-left": "4px 0 0 0 #1b1c12",
        "hard-top": "0 -4px 0 0 #1b1c12",
      },
      borderRadius: {
        doodle: "1.1rem 0.95rem 1.25rem 0.85rem",
        "doodle-sm": "0.75rem 0.6rem 0.85rem 0.7rem",
        "doodle-lg": "1.45rem 1.2rem 1.55rem 1.1rem",
      },
      backgroundImage: {
        "paper-dots":
          "radial-gradient(circle at 1px 1px, rgba(27,28,18,0.08) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};

export default config;
