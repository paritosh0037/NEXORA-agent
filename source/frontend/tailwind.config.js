/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#020502',
        surface: '#050a05',
        'neon-cyan': '#00ff66',
        'neon-red': '#ff3300',
        'neon-green': '#39ff14',
        'neon-purple': '#00ff33',
        'black-deep': '#010301',
        'black-rich': '#020502',
        'purple-core': '#008f11',
        'purple-bright': '#00ff41',
        'purple-glow': '#00ff66',
        'purple-soft': '#adffb4',
        'white-pure': '#ffffff',
        'white-dim': 'rgba(240, 255, 240, 0.6)',
      },
      fontFamily: {
        editorial: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', '"Liberation Mono"', '"Courier New"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-slow': 'pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite alternate',
        'float': 'float 4s ease-in-out infinite',
        'grain': 'grain 8s steps(10) infinite',
        'explosion-pulse': 'explosion-pulse 1.8s ease-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 255, 102, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 255, 102, 0.6), 0 0 30px rgba(0, 255, 102, 0.4)' }
        },
        'pulse-glow': {
          '0%, 100%': { opacity: 1, filter: 'brightness(1)' },
          '50%': { opacity: .7, filter: 'brightness(1.5)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: .5 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-5%, -10%)' },
          '20%': { transform: 'translate(-15%, 5%)' },
          '30%': { transform: 'translate(7%, -25%)' },
          '40%': { transform: 'translate(-5%, 25%)' },
          '50%': { transform: 'translate(-15%, 10%)' },
          '60%': { transform: 'translate(15%, 0%)' },
          '70%': { transform: 'translate(0%, 15%)' },
          '80%': { transform: 'translate(3%, 35%)' },
          '90%': { transform: 'translate(-10%, 10%)' },
        },
        'explosion-pulse': {
          '0%': { transform: 'scale(0.95)', opacity: 0.8 },
          '50%': { transform: 'scale(1.05)', opacity: 1 },
          '100%': { transform: 'scale(0.95)', opacity: 0.8 },
        }
      }
    },
  },
  plugins: [],
}
