/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        night: {
          950: '#04060d',
          900: '#070b16',
          800: '#0a1020',
          700: '#0f1830',
          600: '#16213f',
        },
        azure: {
          deep: '#0b3fbf',
          main: '#2f7bff',
          soft: '#6fa8ff',
          mist: '#9cc4ff',
        },
        neon: {
          deep: '#0a9fd0',
          main: '#4cd9ff',
          soft: '#a8f0ff',
        },
        ice: {
          strong: '#f2f7ff',
          main: '#ccdaef',
          dim: '#8ba0bf',
        },
      },
      fontFamily: {
        title: ['"Readex Pro"', '"IBM Plex Sans Arabic"', 'sans-serif'],
        body: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float-y 7s ease-in-out infinite',
        'float-slow': 'float-y 11s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
        'shimmer': 'shimmer-sweep 2.6s ease-in-out infinite',
        'spin-slow': 'spin 26s linear infinite',
        'glow-ring': 'glow-ring 3.4s ease-in-out infinite',
        'rise': 'rise 0.7s cubic-bezier(0.22,1,0.36,1) both',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
