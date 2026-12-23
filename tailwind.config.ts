import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#0e1117", panel: "#1a1d24", gold: "#d4af37", glow: "#f4c430", royal: "#10276b" },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
        ],
        display: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
        ],
      },
      keyframes: {
        rise: { from: { opacity: "0", translate: "0 24px" }, to: { opacity: "1", translate: "0 0" } },
        drift: { "0%,100%": { transform: "translate(0,0)" }, "50%": { transform: "translate(60px,40px)" } },
      },
      animation: { rise: "rise .7s cubic-bezier(.16,1,.3,1) both", drift: "drift 18s ease-in-out infinite" },
    },
  },
};
export default config;
