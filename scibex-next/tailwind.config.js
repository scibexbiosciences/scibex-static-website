/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#202833", deep: "#11161c", mid: "#2a3440" },
        medical: { DEFAULT: "#49bfd0", bright: "#68d4df" },
        emerald: { DEFAULT: "#8474d8", bright: "#a193ed" },
        gold: { DEFAULT: "#8474d8", soft: "#b2a7f0" },
        paper: { DEFAULT: "#f4f7f8", warm: "#e9eff1" },
        ink: "#19212a",
        slate: { DEFAULT: "#5a6772" },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        sm: "0 2px 10px rgba(10,31,68,0.06)",
        md: "0 14px 40px rgba(10,31,68,0.10)",
        lg: "0 30px 70px rgba(10,31,68,0.18)",
      },
      maxWidth: { wrap: "1240px" },
    },
  },
  plugins: [],
};
