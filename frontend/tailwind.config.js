/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // A slate-based palette — clean, professional, not the default blue
      colors: {
        surface: '#F8FAFC',
        card: '#FFFFFF',
        border: '#E2E8F0',
        muted: '#94A3B8',
        primary: {
          DEFAULT: '#3B82F6',
          hover: '#2563EB',
        },
        danger: {
          DEFAULT: '#EF4444',
          hover: '#DC2626',
        },
        archive: {
          DEFAULT: '#F59E0B',
          hover: '#D97706',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
