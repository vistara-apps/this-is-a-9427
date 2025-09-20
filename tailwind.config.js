/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(222, 47%, 11%)',
        accent: 'hsl(210, 80%, 55%)',
        bg: 'hsl(214, 32%, 98%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(222, 47%, 11%)',
        'text-secondary': 'hsl(210, 80%, 55%)',
        dark: {
          bg: 'hsl(222, 47%, 11%)',
          surface: 'hsl(217, 33%, 17%)',
          card: 'hsl(217, 33%, 20%)',
          text: 'hsl(0, 0%, 98%)',
          'text-secondary': 'hsl(210, 40%, 80%)',
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.08)',
        'dark-card': '0 4px 16px hsla(0, 0%, 0%, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      }
    },
  },
  plugins: [],
}