import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}', // Scans src/app
    './components/**/*.{js,ts,jsx,tsx,mdx}', // Scans components/landing
  ],
  theme: {
    extend: {
      fontFamily: {
        boko: ['var(--font-bokor)', 'sans-serif'],
        sans: ['var(--font-open-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;