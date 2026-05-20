/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["'Instrument Serif'", "Georgia", "serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      colors: {
        bg: "#f7f6f5",
        surface: "#ffffff",
        "surface-alt": "#f2f5fa",
        ink: "#000000",
        muted: "rgba(25,25,25,0.56)",
        line: "rgba(0,0,0,0.08)",
        accent: "#2200ff",
        button: "#191919",
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
};
