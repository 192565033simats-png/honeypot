module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 24px 70px rgba(15, 23, 42, 0.08)',
        card: '0 20px 60px rgba(15, 23, 42, 0.06)',
      },
      colors: {
        surface: '#F8FAFC',
        card: '#FFFFFF',
        ink: '#0F172A',
        faint: '#64748B',
        brand: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          500: '#4F46E5',
          600: '#4338CA',
        },
      },
    },
  },
  plugins: [],
};
