// Used by scripts/build-css.sh to bundle the page's styles for offline use.
module.exports = {
  content: ['./www/index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Archivo', 'sans-serif'],
        display: ['var(--font-editorial)', 'Fraunces', 'Georgia', 'serif'],
        nepali: ['Tiro Devanagari Hindi', 'serif']
      }
    }
  }
};
