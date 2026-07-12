/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#7C5CBF',
          light: '#B49DD4',
          dark: '#5A3D9A',
        },
        secondary: '#6BB5A6',
        accent: {
          DEFAULT: '#E8927C',
          soft: '#F5D0C5',
        },
        bg: {
          DEFAULT: '#F8F6FB',
          card: '#FFFFFF',
          section: '#F0EBF8',
        },
        text: {
          DEFAULT: '#2D2840',
          muted: '#6B6580',
        },
        border: '#DDD6F0',
        success: '#4CAF7C',
        warning: '#E8B84B',
        error: '#D96B6B',
        source: '#4A7DBF',
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Lato', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem',
        '5xl': '3rem',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 1px 3px rgba(124,92,191,0.08)',
        md: '0 4px 12px rgba(124,92,191,0.12)',
        lg: '0 8px 24px rgba(124,92,191,0.16)',
      },
      maxWidth: {
        content: '1200px',
        text: '720px',
      },
      keyframes: {
        pulseRing: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.6' },
          '50%': { transform: 'scale(1.08)', opacity: '1' },
        },
      },
      animation: {
        'pulse-ring': 'pulseRing 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
