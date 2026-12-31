// Compilar: npm run build:css  (Tailwind 3.4.17, ver package.json)
module.exports = {
  content: ['./index.html', './404.html', './apps/index.html', './revision-profesional/index.html', './desarrollo-y-mejoras-web/index.html', './privacidad/index.html'],
  theme: {
    extend: {
      colors: {
        ink:  { 950: '#07090a', 900: '#0b0d0e', 850: '#101314', 800: '#14181a', 700: '#1d2225', 600: '#2a3034' },
        acid: { DEFAULT: '#00ff88', 300: '#7dffc0', 400: '#33ff9f', 500: '#00ff88', 600: '#00d873', 700: '#00a85a' },
        paper: { DEFAULT: '#f6f3ec', 2: '#ede8dd' },
        forest: '#00703c',
        snow: '#f4faf7',
        mist: '#c0ccc6',
        slate2: '#4a524e',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
};
