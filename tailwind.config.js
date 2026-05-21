/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        royal: {
          50: "#eef2ff",
          100: "#e0e7ff",
          500: "#1e3a8a",
          600: "#1e40af",
          700: "#1d3a99",
          800: "#172554",
          900: "#0f1b4d",
        },
        gold: {
          400: "#f5c14b",
          500: "#d4a017",
          600: "#b8860b",
        },
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "float": {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        "float": "float 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
