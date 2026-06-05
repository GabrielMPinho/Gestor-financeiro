/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'Aptos', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'Cascadia Code', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#05070a',
          900: '#090d12',
          850: '#0d131a',
          800: '#111923',
          700: '#182432',
          600: '#243548',
        },
        aurora: {
          cyan: '#55f0d4',
          blue: '#7aa7ff',
          green: '#9cffb7',
          amber: '#ffd166',
          rose: '#ff6b8a',
        },
      },
      boxShadow: {
        soft: '0 18px 60px rgba(0, 0, 0, 0.28)',
        insetline: 'inset 0 1px 0 rgba(255, 255, 255, 0.08)',
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
