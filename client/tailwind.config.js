/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Mapped from CSS variables in App.jsx; extend if needed
        'theme-bg': 'var(--theme-bg)',
        'theme-surface': 'var(--theme-surface)',
        'theme-primary': 'var(--theme-primary)',
        'theme-accent': 'var(--theme-accent)',
        'theme-muted': 'var(--theme-muted)',
        'theme-ink': 'var(--theme-ink)',
      },
    },
  },
  plugins: [],
}
