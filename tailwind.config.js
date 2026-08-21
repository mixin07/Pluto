/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pluto: {
          bg: '#FAFAF7',
          text: '#050505',
          accent: '#D95A3A',
          card: '#FFFFFF',
          border: '#E0DED8',
          muted: '#8A8880',
          subtle: '#C8C6C0',
        },
      },
      fontFamily: {
        space: ["Space Grotesk", "sans-serif"],
        jakarta: ["Plus Jakarta Sans", "sans-serif"],
        sans: ["Inter", "Plus Jakarta Sans", "sans-serif"],
        mono: ["monospace"],
      },
    },
  },
  plugins: [],
}
