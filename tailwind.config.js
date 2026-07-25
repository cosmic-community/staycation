/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FF385C',
          dark: '#E31C5F',
          darker: '#D70466',
          light: '#FFF8F9',
        },
        ink: {
          DEFAULT: '#222222',
          soft: '#484848',
          muted: '#717171',
        },
        line: '#DDDDDD',
        shell: '#F7F7F7',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
      },
      borderRadius: {
        pill: '9999px',
        card: '12px',
        xl2: '18px',
      },
      boxShadow: {
        pill: '0 1px 2px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.05)',
        float: '0 6px 16px rgba(0,0,0,0.12)',
        panel: '0 2px 16px rgba(0,0,0,0.12)',
      },
      maxWidth: {
        shell: '1760px',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out both',
      },
    },
  },
  plugins: [],
}