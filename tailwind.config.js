/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#5B6CFF',
        secondary: '#14B8A6',
        textPrimary: '#0F172A',
        textMuted: '#64748B',
        cardBorder: '#DBEAFE',
        imageBg: '#EFF6FF',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
