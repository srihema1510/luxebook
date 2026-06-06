/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        luxury: {
          bg:        '#0a0a0f',
          surface:   '#12121a',
          card:      '#1a1a28',
          border:    '#2a2a42',
          accent:    '#c9a84c',
          gold:      '#e8c96b',
          champagne: '#f0d890',
          muted:     '#6b6b8f',
          text:      '#e8e8f0',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        serif:   ['Playfair Display', 'Georgia', 'serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gold-gradient':    'linear-gradient(135deg, #c9a84c 0%, #e8c96b 50%, #f0d890 100%)',
        'dark-gradient':    'linear-gradient(135deg, #0a0a0f 0%, #12121a 50%, #1a1a28 100%)',
        'purple-gradient':  'linear-gradient(135deg, #1a0a2e 0%, #16213e 100%)',
        'glass-gradient':   'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
      },
      boxShadow: {
        'gold':      '0 0 30px rgba(201, 168, 76, 0.3)',
        'gold-sm':   '0 0 15px rgba(201, 168, 76, 0.2)',
        'glass':     '0 8px 32px rgba(0, 0, 0, 0.4)',
        'luxury':    '0 20px 60px rgba(0, 0, 0, 0.6)',
        'glow':      '0 0 40px rgba(201, 168, 76, 0.15)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'shimmer':       'shimmer 2s linear infinite',
        'float':         'float 6s ease-in-out infinite',
        'pulse-gold':    'pulse-gold 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up':      'slideUp 0.6s ease-out',
        'fade-in':       'fadeIn 0.8s ease-out',
        'scale-in':      'scaleIn 0.4s ease-out',
        'glow-pulse':    'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        'pulse-gold': {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.5' },
        },
        slideUp: {
          '0%':   { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',    opacity: '1' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%':   { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)',   opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201, 168, 76, 0.2)' },
          '50%':      { boxShadow: '0 0 50px rgba(201, 168, 76, 0.5)' },
        },
      },
    },
  },
  plugins: [],
}
