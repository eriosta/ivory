/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FFFEFB',
          100: '#FFFCF5',
          200: '#FFF9EB',
          300: '#FFF5DC',
          400: '#FFEFC8',
          500: '#FAE9C8',
          600: '#E8D4A8',
          700: '#D4BC88',
          800: '#B89B62',
          900: '#8A7348',
        },
        cream: {
          50: '#FFFDF9',
          100: '#FFFBF2',
          200: '#FFF7E6',
          300: '#FFF2D6',
          400: '#FFEDC4',
          500: '#F5E6D3',
          600: '#E8D5B8',
          700: '#D4BE98',
          800: '#BFA678',
          900: '#9A8358',
        },
        rosegold: {
          50: '#FDF8F6',
          100: '#FCF0EC',
          200: '#F9DFD6',
          300: '#F4C9BB',
          400: '#E8A999',
          500: '#D4927E',
          600: '#B76E79',
          700: '#9D5A63',
          800: '#7D4750',
          900: '#5E363C',
        },
        tan: {
          50: '#FDFBF7',
          100: '#FAF6ED',
          200: '#F5ECD8',
          300: '#EDE0BF',
          400: '#E2D0A2',
          500: '#D4BC84',
          600: '#C4A86A',
          700: '#A88E52',
          800: '#8A7342',
          900: '#6B5A34',
        },
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['Lato', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
