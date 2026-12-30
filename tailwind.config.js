/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{html,js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pcs: {
          navy: "#03045E",
          btn: "#101166",
          dark: "#06071B",
          elev: "#0D0F2D",
          accent: "#FF006E",
          ink: "#0A0B1E",
          muted: "#585D78",
          canvas: "#FAFBFD",
          slate: "#F3F4F8",
        },
      },
      fontFamily: {
        sans: ['"WF Visual Sans"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "sans-serif"],
        serif: ['"Playfair Display"', "Georgia", "serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        floatDelay: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(7px)" },
        },
        fadeSwap: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.8)", opacity: "0.7" },
          "70%": { transform: "scale(2.1)", opacity: "0" },
          "100%": { transform: "scale(2.1)", opacity: "0" },
        },
        orbitSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        orbitReverse: {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
        "float-slow": "floatSlow 5.5s ease-in-out infinite",
        "float-delay": "floatDelay 6.2s ease-in-out infinite",
        "fade-swap": "fadeSwap 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "pulse-ring": "pulseRing 2.2s ease-out infinite",
        "orbit-spin": "orbitSpin 22s linear infinite",
        "orbit-reverse": "orbitReverse 30s linear infinite",
      },
      boxShadow: {
        stage: "0 32px 80px -28px rgba(3, 4, 94, 0.32), 0 12px 28px -12px rgba(3, 4, 94, 0.14)",
        card: "0 22px 46px -24px rgba(3, 4, 94, 0.24)",
        glow: "0 0 60px -12px rgba(255, 0, 110, 0.38)",
      },
    },
  },
  plugins: [],
};
