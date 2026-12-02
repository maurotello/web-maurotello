// npx --yes tailwindcss@3.4.17 --output portfolio.css --minify
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        ink:  { 950: '#07090a', 900: '#0b0d0e', 850: '#101314', 800: '#14181a', 700: '#1d2225', 600: '#2a3034' },
        acid: { DEFAULT: '#00ff88', 300: '#7dffc0', 400: '#33ff9f', 500: '#00ff88', 600: '#00d873', 700: '#00a85a' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
};
