/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#0E7C4A',
          dark: '#0A5C36',
          light: '#E7F3EA',
        },
        ink: '#16241D',
        sand: '#F6F7F1',
        paper: '#FFFFFF',
        amber: {
          DEFAULT: '#E8A23B',
          light: '#FBF0DD',
        },
        clay: {
          DEFAULT: '#C8553D',
          light: '#FBEAE5',
        },
        line: '#E3E6DC',
        muted: '#6B7568',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(22,36,29,0.06), 0 8px 24px -12px rgba(22,36,29,0.12)',
        phone: '0 30px 60px -20px rgba(22,36,29,0.35)',
      },
    },
  },
  plugins: [],
};
