/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        neonBlue: "#00E5FF",
        neonPurple: "#8A2BE2",
        neonPink: "#FF4EC3",
        panel: "#0b0f17",
        muted: "#8892A6"
      },
      boxShadow: {
        'neon-glow': '0 0 24px rgba(0, 229, 255, 0.08), 0 0 48px rgba(138, 43, 226, 0.04)'
      },
      backgroundImage: {
        'radial-neon': 'radial-gradient(ellipse at center, rgba(138,43,226,0.12), transparent 35%)'
      }
    }
  },
  plugins: []
}