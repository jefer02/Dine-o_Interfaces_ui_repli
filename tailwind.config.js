/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        room: {
          wall: '#2b2723',
          wallLight: '#4a423a',
          shadow: '#191613',
          wood: '#8a6a49',
          sofa: '#3a3733',
          lamp: '#f6e6c8',
        },
      },
      fontFamily: {
        ui: ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'Inter', 'Segoe UI', 'sans-serif'],
      },
      backdropBlur: {
        glass: '28px',
      },
      boxShadow: {
        panel: '0 40px 90px -20px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.10) inset',
        dock: '0 24px 60px -18px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.10) inset',
        glow: '0 0 120px 40px rgba(255,214,150,0.18)',
      },
      keyframes: {
        floatIn: {
          '0%': { opacity: '0', transform: 'translateY(18px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        breathe: {
          '0%,100%': { opacity: '0.85' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        floatIn: 'floatIn 700ms cubic-bezier(0.22,1,0.36,1) both',
        breathe: 'breathe 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
