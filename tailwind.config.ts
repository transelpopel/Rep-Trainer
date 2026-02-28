import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2196F3',
        'light-blue': '#EAF4FB',
        success: '#4CAF50',
        error: '#F44336',
        warning: '#FF9800',
      },
    },
  },
  plugins: [],
}
export default config
