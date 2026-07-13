/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a', // deep black
        surface: '#171717',    // dark charcoal
        primary: '#FFD700',    // shining gold
        primaryHover: '#FDB931',// slightly darker gold
        accent: '#D4AF37',     // metallic gold
        danger: '#ef4444',     // red-500
        success: '#10b981',    // emerald-500
        textMain: '#f8fafc',   // slate-50
        textMuted: '#a1a1aa',  // zinc-400
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
