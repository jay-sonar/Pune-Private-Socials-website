import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"], theme: { extend: { colors: { ink: "#05030a", plum: "#21102f", neon: "#ff3fb4", violet: "#8b5cf6", mint: "#7fffd4" }, boxShadow: { glow: "0 0 32px rgba(255,63,180,.24)", violet: "0 0 28px rgba(139,92,246,.24)" } } }, plugins: [] };
export default config;
