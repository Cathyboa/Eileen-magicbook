import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#08132c',
        lunar: '#d9e2ff',
        aurum: '#f0c96b',
        starlight: '#a8d1ff',
      },
      boxShadow: {
        glow: '0 0 45px rgba(240, 201, 107, 0.22)',
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'night-sky': 'radial-gradient(circle at top, rgba(168,209,255,0.14), transparent 35%), radial-gradient(circle at bottom right, rgba(240,201,107,0.08), transparent 30%), linear-gradient(180deg, #091726 0%, #08132c 100%)',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulse: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(0.96)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        drift: 'drift 10s ease-in-out infinite',
        pulse: 'pulse 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
