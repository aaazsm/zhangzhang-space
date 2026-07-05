/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: '#faf8f3',
        'warm-brown': '#a1887f',
        'ink-green': '#4a5c52',
        'maru-gold': '#e6c98c',
        'candle-orange': '#f0c674',
        'deep-brown': '#6d5c4e',
        'cream-white': '#fdfcfa',
        'soft-orange': '#f5d5a0',
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', 'Georgia', 'serif'],
        hand: ['"Ma Shan Zheng"', 'cursive'],
      },
      maxWidth: {
        layout: '1700px',
      },
      backgroundImage: {
        'parchment-texture':
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        'slow-zoom': 'slowZoom 28s ease-in-out infinite alternate',
      },
      keyframes: {
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
      },
    },
  },
  plugins: [],
}
