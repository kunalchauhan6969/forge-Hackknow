/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink:    '#0a0a0a',
        paper:  '#faf7f2',
        yellow: '#ffea00',
        pink:   '#ff2e63',
        lime:   '#b6ff39',
        cyan:   '#00f5ff',
        orange: '#ff6b00',
        'ink-faint': '#8a8275',
        'paper-dark': '#1a1714',
      },
      fontFamily: {
        display: ['Archivo Black', 'sans-serif'],
        body:    ['Plus Jakarta Sans', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
        serif:   ['Fraunces', 'serif'],
      },
      boxShadow: {
        brutal:    '4px 4px 0 #0a0a0a',
        'brutal-lg': '6px 6px 0 #0a0a0a',
        'brutal-xl': '8px 8px 0 #0a0a0a',
        'brutal-pink': '4px 4px 0 #ff2e63',
        'brutal-yellow': '4px 4px 0 #ffea00',
      },
      borderWidth: { 3: '3px' },
      animation: {
        'blink':    'blink 1s step-end infinite',
        'slide-up': 'slideUp 0.4s ease forwards',
        'slide-in': 'slideIn 0.35s ease forwards',
        'fade-in':  'fadeIn 0.5s ease forwards',
        'scale-in': 'scaleIn 0.3s ease forwards',
        'marquee':  'marquee 25s linear infinite',
      },
      keyframes: {
        blink:    { '0%,100%': { opacity: 1 }, '50%': { opacity: 0 } },
        slideUp:  { from: { opacity: 0, transform: 'translateY(24px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        slideIn:  { from: { opacity: 0, transform: 'translateX(-20px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
        fadeIn:   { from: { opacity: 0 }, to: { opacity: 1 } },
        scaleIn:  { from: { opacity: 0, transform: 'scale(0.92)' }, to: { opacity: 1, transform: 'scale(1)' } },
        marquee:  { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
    },
  },
  plugins: [],
}
