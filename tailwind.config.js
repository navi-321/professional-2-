/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/styles/**/*.css',
  ],
  theme: {
    extend: {
      colors: {
        cream:      '#FAF9F7',
        stone:      '#E8E6E1',
        mist:       '#D4CFC7',
        sage:       '#2D4A3E',
        'sage-light': '#3D6354',
        'sage-dark':  '#1F3329',
        coral:      '#C45D3A',
        'coral-light': '#D4754E',
        ink:        '#1A1A1A',
        graphite:   '#3D3D3D',
        pewter:     '#8B8680',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '8xl': '86rem',
      },
      letterSpacing: {
        widest2: '0.12em',
      },
    },
  },
  plugins: [],
};