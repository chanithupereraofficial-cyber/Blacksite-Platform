/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: '#080c14',
          panel: '#0e1524',
          card: '#131b2e',
          border: '#1f2d47',
          cyan: '#00f0ff',
          neonBlue: '#38bdf8',
          dimCyan: 'rgba(0, 240, 255, 0.15)',
          amber: '#f59e0b',
          red: '#ef4444',
          gold: '#eab308',
          green: '#10b981'
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'Consolas', 'Menlo', 'Monaco', 'monospace'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'cyan-glow': '0 0 20px rgba(0, 240, 255, 0.35)',
        'red-glow': '0 0 20px rgba(239, 68, 68, 0.4)',
        'gold-glow': '0 0 25px rgba(234, 179, 8, 0.5)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'flicker': 'flicker 2s infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' }
        }
      }
    },
  },
  plugins: [],
}
