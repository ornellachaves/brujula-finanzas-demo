/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        noche: '#0E1B2C',
        panel: '#15263B',
        borde: '#24384F',
        menta: '#3DDC97',
        mentaosc: '#1F7A5A',
        niebla: '#B7C3D3',
        gris: '#8A9AB0',
      },
      fontFamily: { sans: ['Manrope', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};
