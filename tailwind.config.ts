import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#7E53D4',
          light: '#9B7FDB',
          dark: '#6441A5',
        },
        yellow: {
          brand: '#FED501',
          light: '#FFF9C4',
        },
        cyan: {
          brand: '#85F4FA',
        },
      },
    },
  },
  plugins: [],
}
export default config
