/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Warm, woody, green & cozy palette
        cream: {
          50: '#FBF8F2',
          100: '#F6EFE3',
          200: '#EADFCB',
        },
        forest: {
          DEFAULT: '#2E4034',
          50: '#EAF0EC',
          400: '#5C7A67',
          600: '#3A5244',
          700: '#2E4034',
          900: '#1C2820',
        },
        sage: {
          DEFAULT: '#7C9473',
          light: '#9FB495',
        },
        wood: {
          DEFAULT: '#8A6A4B',
          light: '#B79373',
          dark: '#5E4632',
        },
        espresso: '#33261B',
        amber: {
          DEFAULT: '#C77D3C',
          light: '#E0A567',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Karla', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        300: '300',
        400: '400',
        500: '500',
        600: '600',
        700: '700',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(51, 38, 27, 0.25)',
        card: '0 20px 60px -20px rgba(46, 64, 52, 0.35)',
      },
      keyframes: {
        'steam': {
          '0%': { transform: 'translateY(0) scaleX(1)', opacity: '0' },
          '30%': { opacity: '0.5' },
          '100%': { transform: 'translateY(-24px) scaleX(1.6)', opacity: '0' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        steam: 'steam 3s ease-out infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
