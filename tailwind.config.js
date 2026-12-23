/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B00',
        'primary-dark': '#E55A00',
        slate: { DEFAULT: '#1E293B', light: '#475569', muted: '#64748B' },
        cream: '#FAFAF9',
        creamDark: '#E7E5E4',
        accent: '#2563EB',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(30,41,59,0.12)',
        glow: '0 12px 32px -10px rgba(255,107,0,0.45)',
      },
    },
  },
  plugins: [],
}
