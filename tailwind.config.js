/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#18352f',
        canvas: '#f7f7f2',
        leaf: '#2f6c57',
        lime: '#d8f078',
        muted: '#84918b',
      },
      fontFamily: {
        sans: ['DM Sans', 'ui-sans-serif', 'system-ui'],
        display: ['Manrope', 'DM Sans', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        card: '0 18px 48px rgba(27, 54, 45, 0.07)',
      },
    },
  },
  plugins: [],
};
