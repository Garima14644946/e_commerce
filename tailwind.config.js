export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: '#d4af37',
        'soft-gray': '#f5f5f5',
        'charcoal': '#111111',
      },
      boxShadow: {
        glow: '0 20px 60px rgba(216, 180, 60, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
