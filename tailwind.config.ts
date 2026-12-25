import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2f8ff',
          100: '#dceeff',
          500: '#1e88e5',
          600: '#1565c0',
          700: '#0d47a1',
        },
        accent: '#22d3ee',
      },
      boxShadow: {
        glow: '0 20px 60px rgba(30,136,229,0.25)',
      },
    },
  },
  plugins: [],
} satisfies Config;
