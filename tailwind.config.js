/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:      { DEFAULT: '#0A0F12', surface: '#111820', deep: '#060A0D' },
        border:  { DEFAULT: '#1E2A35', light: '#243040' },
        accent:  { DEFAULT: '#00F5FF', dark: '#00C8D4' },
        muted:   '#8A9BB0',
        brand: {
          heading: '#FFFFFF',
          body:    '#CBD5E1',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card:  '0 1px 8px rgba(0,0,0,0.3)',
        hover: '0 4px 24px rgba(0,0,0,0.5)',
        glow:  '0 0 24px rgba(0,245,255,0.15)',
      },
      borderRadius: {
        card: '6px',
        btn:  '4px',
      },
      animation: {
        'fade-in':   'fade-in 0.6s ease forwards',
        'slide-up':  'slide-up 0.5s ease forwards',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
