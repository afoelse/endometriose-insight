/** @type {import('tailwindcss').Config} */
// Design system: clean, high-contrast. All radii and spacing follow an 8px grid.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#5B21B6', // violet — 9.6:1 on white
          dark: '#3B0F7A',
          light: '#C4B5FD',
          soft: '#F1ECFE',
        },
        secondary: {
          DEFAULT: '#0F766E', // teal — 5.5:1 on white
          soft: '#E6F4F2',
        },
        accent: {
          DEFAULT: '#BE185D', // rose — 6.0:1 on white
          soft: '#FCE7F3',
        },
        highlight: {
          DEFAULT: '#FFD43B', // endometriosis awareness yellow (use with ink text)
          soft: '#FFF6D1',
        },
        ink: '#120E24',
        bg: {
          DEFAULT: '#FAFAFC',
          card: '#FFFFFF',
          section: '#F3F1F9',
        },
        text: {
          DEFAULT: '#120E24',
          muted: '#4A4661',
        },
        border: {
          DEFAULT: '#E4E1EE',
          strong: '#C9C4D9',
        },
        success: '#15803D',
        warning: '#B45309',
        error: '#B91C1C',
        source: '#1D4ED8',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        none: '0',
        sm: '8px',
        DEFAULT: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(18,14,36,0.06)',
        md: '0 8px 24px -8px rgba(18,14,36,0.14)',
        lg: '0 24px 48px -16px rgba(18,14,36,0.20)',
      },
      maxWidth: {
        content: '1200px',
        text: '720px',
        read: '680px',
      },
      keyframes: {
        pulseRing: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.6' },
          '50%': { transform: 'scale(1.08)', opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'pulse-ring': 'pulseRing 3s ease-in-out infinite',
        'fade-up': 'fadeUp 400ms ease-out both',
      },
    },
  },
  plugins: [],
}
