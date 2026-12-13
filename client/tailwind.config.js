/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#03040a",
          900: "#060814",
          800: "#0b0f1f",
          700: "#11162b",
          600: "#1a2140",
        },
        electric: "#3b82f6",
        azure: "#60a5fa",
        violet: "#8b5cf6",
        cyan: "#22d3ee",
      },
      fontFamily: {
        display: ["Sora", "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(59, 130, 246, 0.55)",
        violetGlow: "0 0 40px -8px rgba(139, 92, 246, 0.55)",
        panel: "0 20px 60px -20px rgba(0, 0, 0, 0.7)",
      },
      backgroundImage: {
        "accent-gradient": "linear-gradient(120deg, #3b82f6 0%, #8b5cf6 50%, #22d3ee 100%)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(1.8)", opacity: "0" },
        },
      },
      animation: {
        shimmer: "shimmer 6s linear infinite",
        pulseRing: "pulseRing 2.2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
