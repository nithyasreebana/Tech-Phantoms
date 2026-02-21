import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Government Portal Colors — Smart Health Surveillance System
        gov: {
          blue: {
            DEFAULT: '#004aad',
            light: '#1a6fd4',
            dark: '#003585',
            50: '#e6f0ff',
            100: '#c0d8ff',
            200: '#8ab8ff',
            300: '#5598ff',
            400: '#2576ff',
            500: '#004aad',
            600: '#003d90',
            700: '#003073',
            800: '#002356',
            900: '#001639',
          },
          green: {
            DEFAULT: '#28a745',
            light: '#48c663',
            dark: '#1e7e34',
            50: '#e9f7ec',
          },
          gold: {
            DEFAULT: '#ffcc00',
            light: '#ffe066',
            dark: '#cc9900',
          },
          red: {
            DEFAULT: '#dc3545',
            light: '#e55d6b',
            50: '#fdecea',
          },
          orange: {
            DEFAULT: '#E65100',
            light: '#FF9800',
            50: '#FFF3E0',
          },
          gray: {
            DEFAULT: '#F5F5F5',
            50: '#FAFAFA',
            100: '#F5F5F5',
            200: '#EEEEEE',
            300: '#E0E0E0',
            400: '#BDBDBD',
            500: '#9E9E9E',
            600: '#757575',
            700: '#616161',
            800: '#424242',
            900: '#212121',
          },
        },
        // Backward-compat aliases
        primary: {
          DEFAULT: '#004aad',
          dark: '#003585',
          light: '#1a6fd4',
        },
        secondary: {
          DEFAULT: '#28a745',
          dark: '#1e7e34',
          light: '#48c663',
        },
        accent: {
          DEFAULT: '#ffcc00',
          dark: '#cc9900',
          light: '#ffe066',
        },
        success: '#28a745',
        warning: '#E65100',
        navy: {
          DEFAULT: '#004aad',
          light: '#1a6fd4',
        },
        cream: '#F5F5F5',
        mint: '#e9f7ec',
        coral: '#fdecea',
      },
      fontFamily: {
        sans: ['Roboto', 'Open Sans', 'sans-serif'],
        heading: ['Roboto', 'Open Sans', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
} satisfies Config;
