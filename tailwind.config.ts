import type { Config } from 'tailwindcss';
import tailwindcssAnimate from 'tailwindcss-animate';

/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * Tailwind CSS configuration with custom cyber-water theme.
 * Deep ocean blues, emerald greens, neon cyan accents, glassmorphism.
 */
const config: Config = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        /* Deep ocean blue palette */
        ocean: {
          50: '#e6edf5',
          100: '#c0d0e6',
          200: '#96b0d4',
          300: '#6c90c2',
          400: '#4d78b5',
          500: '#2e60a8',
          600: '#2558a0',
          700: '#1a4e97',
          800: '#10448d',
          900: '#0a1f44',
          950: '#060f22',
        },
        /* Emerald green / neon green */
        emerald: {
          DEFAULT: '#00ff9d',
          50: '#e0fff2',
          100: '#b3ffe0',
          200: '#80ffcc',
          300: '#4dffb8',
          400: '#26ffa9',
          500: '#00ff9d',
          600: '#00e08a',
          700: '#00c077',
          800: '#00a064',
          900: '#006641',
        },
        /* Neon cyan accent */
        cyan: {
          DEFAULT: '#00f0ff',
          50: '#e0fdff',
          100: '#b3f9ff',
          200: '#80f5ff',
          300: '#4df1ff',
          400: '#26eeff',
          500: '#00f0ff',
          600: '#00d4e0',
          700: '#00b8c0',
          800: '#009ca0',
          900: '#006466',
        },
        /* Card/glass backgrounds – light theme */
        glass: {
          DEFAULT: 'rgba(255, 255, 255, 0.9)',
          light: 'rgba(248, 250, 252, 0.8)',
          dark: 'rgba(241, 245, 249, 0.95)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'cyber-gradient': 'linear-gradient(135deg, #f0fdf4 0%, #ecfeff 50%, #f0fdf4 100%)',
        'glow-emerald': 'radial-gradient(circle, rgba(5,150,105,0.06) 0%, transparent 70%)',
        'glow-cyan': 'radial-gradient(circle, rgba(8,145,178,0.06) 0%, transparent 70%)',
      },
      boxShadow: {
        'neon-emerald': '0 2px 8px rgba(5, 150, 105, 0.15), 0 1px 3px rgba(5, 150, 105, 0.10)',
        'neon-cyan': '0 2px 8px rgba(8, 145, 178, 0.15), 0 1px 3px rgba(8, 145, 178, 0.10)',
        'neon-blue': '0 2px 8px rgba(59, 130, 246, 0.15), 0 1px 3px rgba(59, 130, 246, 0.10)',
        glass: '0 1px 3px 0 rgba(0, 0, 0, 0.06), 0 4px 12px rgba(0, 0, 0, 0.04)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'water-flow': 'waterFlow 3s linear infinite',
        'fade-up': 'fadeUp 0.6s ease-out',
        float: 'float 6s ease-in-out infinite',
        ripple: 'ripple 2s ease-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '1', filter: 'brightness(1)' },
          '50%': { opacity: '0.8', filter: 'brightness(1.3)' },
        },
        waterFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        ripple: {
          '0%': { transform: 'scale(0.8)', opacity: '1' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
