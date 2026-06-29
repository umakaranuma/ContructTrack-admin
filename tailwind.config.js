/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ConstructTrack design system — dark navy + gold palette
        navy: {
          primary: '#0A1628',   // deepest background
          secondary: '#112240', // sidebar / card background
          light: '#1A3356',     // hover states
          border: '#1E3A5F',    // subtle borders
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#F0C96B',
        },
        offwhite: '#F4F2ED',
        muted: '#7A8BA0',
        // semantic colors
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
