module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./pages/**/*.{ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#0ff',
        electric: '#00aaff',
        violet: '#8a2be2',
        deep: '#050507',
        darkgray: '#0f1724'
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: []
}
