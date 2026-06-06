/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-bg': "var(--color-bg)",
        'brand-bg2': "var(--color-bg2)",
        'brand-bg3': "var(--color-bg3)",
        'brand-violet': "var(--color-violet)",
        'brand-violet2': "var(--color-violet2)",
        'brand-blue': "var(--color-blue)",
        'brand-blue2': "var(--color-blue2)",
        'brand-muted': "var(--color-muted)",
        'brand-soft': "var(--color-soft)",
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(139, 61, 255, 0.3)',
        'glow-blue': '0 0 20px rgba(31, 107, 255, 0.3)',
      }
    },
  },
  plugins: [],
}
