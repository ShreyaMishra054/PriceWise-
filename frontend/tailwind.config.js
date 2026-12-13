/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        pw: {
          primary: '#7C3AED',
          'primary-hover': '#6D28D9',
          secondary: '#EDE9FE',
          bg: '#FFFFFF',
          surface: '#F8F7FF',
          accent: '#8B5CF6',
          success: '#16A34A',
          'success-bg': '#DCFCE7',
          text: '#25264A',
          muted: '#64668B',
          border: '#E5E7EB',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(124, 58, 237, 0.06), 0 1px 4px -1px rgba(37, 38, 74, 0.04)',
        'card-hover': '0 12px 30px -4px rgba(124, 58, 237, 0.14), 0 4px 10px -2px rgba(37, 38, 74, 0.06)',
      },
    },
  },
  plugins: [],
};
