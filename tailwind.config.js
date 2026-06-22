/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#E9F2F1',
          100: '#CFE2E0',
          200: '#9FC4C1',
          300: '#5E938F',
          400: '#2E726E',
          500: '#1B605C',
          600: '#156461',
          700: '#0F4C4A',
          800: '#0A3635',
          900: '#062423',
        },
        gold: {
          50: '#FBF3E7',
          100: '#F6E4C9',
          200: '#EFCD98',
          300: '#E7B873',
          400: '#E0A458',
          500: '#C97B2C',
          600: '#A65F1C',
        },
        ink: '#14201F',
        slate: '#46595A',
        muted: '#6C7D7D',
        line: '#E4E0D6',
        cloud: '#F4F1EA',
        paper: '#FAF8F2',
        white: '#FFFFFF',
        success: '#1F7A5C',
        warning: '#B7791F',
        danger: '#B23A2E',
        info: '#156461',
      },
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xs: '6px',
        sm: '10px',
        DEFAULT: '14px',
        md: '16px',
        lg: '20px',
        xl: '28px',
        '2xl': '36px',
        pill: '999px',
      },
      boxShadow: {
        xs: '0 1px 2px rgba(6,36,35,0.06)',
        sm: '0 2px 6px rgba(6,36,35,0.06), 0 1px 2px rgba(6,36,35,0.04)',
        md: '0 8px 24px -6px rgba(6,36,35,0.12), 0 2px 6px rgba(6,36,35,0.06)',
        lg: '0 18px 40px -12px rgba(6,36,35,0.16), 0 4px 10px rgba(6,36,35,0.06)',
        xl: '0 30px 60px -16px rgba(6,36,35,0.22)',
        ring: '0 0 0 4px rgba(224,164,88,0.45)',
        inset: 'inset 0 1px 0 rgba(255,255,255,0.5)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22,1,0.36,1)',
        soft: 'cubic-bezier(0.4,0,0.2,1)',
      },
      transitionDuration: {
        reveal: '600ms',
      },
      maxWidth: {
        container: '1200px',
        band: '1320px',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
