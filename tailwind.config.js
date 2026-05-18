/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        'cream-bg': '#000000',     // Keeping old names temporarily to avoid breakage during transition
        'cream-alt': '#0a0a0a',
        'border-soft': '#262626',
        'text-deep': '#ffffff',
        'text-muted': '#a3a3a3',
        'accent-gold': '#ef4444',
        
        // New semantically named colors
        'bg-base': '#000000',
        'bg-surface': '#0a0a0a',
        'bg-surface-hover': '#141414',
        'border-subtle': '#262626',
        'border-strong': '#333333',
        'text-primary': '#ffffff',
        'text-secondary': '#a3a3a3',
        'accent-primary': '#ef4444',
        'accent-glow': 'rgba(239, 68, 68, 0.15)'
      }
    },
  },
  plugins: [],
}