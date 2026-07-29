/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#0B1117',
          800: '#111B23',
          700: '#192731',
          600: '#1F2D38',
          500: '#2B3B45',
          400: '#3A4D59',
        },
        steel: {
          50: '#F2F5F7',
          300: '#C3CFD8',
          400: '#AAB7C0',
          500: '#8896A1',
        },
        flame: {
          500: '#FF6B1A',
          400: '#FF8642',
          600: '#E55A0E',
          700: '#C44A08',
        },
        signal: {
          500: '#6BCB77',
          400: '#8AD894',
          600: '#52B05E',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.03em',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'line-grow': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        'gauge-sweep': {
          '0%': { transform: 'rotate(-120deg)' },
          '100%': { transform: 'rotate(60deg)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.8)', opacity: '0.7' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
        'scan': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'line-grow': 'line-grow 1.2s cubic-bezier(0.22, 1, 0.36, 1) both',
        'pulse-ring': 'pulse-ring 2.4s ease-out infinite',
        'scan': 'scan 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
