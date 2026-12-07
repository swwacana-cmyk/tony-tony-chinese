/** Diekstrak dari tony_tony_chinese.html */
module.exports = Object.assign({
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        chinese: ['"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
      colors: {
        bamboo: {
          50: '#fff1f3',
          100: '#ffe4e8',
          200: '#fecdd6',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          900: '#4c0519',
        },
        panda: {
          bg: '#fdf8f6',
          card: '#ffffff',
          ink: '#291d1e',
          muted: '#786265',
          border: '#f2e2e4',
          darkbg: '#161112',
          darkcard: '#21191b',
          darkborder: '#382a2d',
          coral: '#e11d48',
          amber: '#f59e0b'
        }
      },
      boxShadow: {
        'panda': '0 10px 30px -10px rgba(225, 29, 72, 0.10)',
        'panda-lg': '0 20px 40px -15px rgba(225, 29, 72, 0.18)',
      }
    }
  }
}, { content: ['./src/index.html'] });
