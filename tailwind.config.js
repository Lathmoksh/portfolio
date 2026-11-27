/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          bg: '#F5F3EC',
          card: '#FCFBF9',
          subtle: '#EFECE3',
          border: '#E5E0D5',
          borderDark: '#D5CFC2',
          ink: '#181715',
          body: '#3C3933',
          muted: '#6E695E',
          accent: '#1C2B46'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'SFMono-Regular', 'Menlo', 'monospace']
      }
    },
  },
  plugins: [],
}
