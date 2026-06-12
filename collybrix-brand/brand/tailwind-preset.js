/**
 * Collybrix · Tailwind preset
 * Tailwind v3:  module.exports = { presets: [require('./tailwind-preset.js')] }
 * Tailwind v4:  prefiere @theme en CSS (ver tokens.css); usa este preset si sigues en v3
 *               o quieres las utilidades `cb-*` en JS.
 */
module.exports = {
  theme: {
    extend: {
      colors: {
        cb: {
          navy: { 900: '#07375C', 800: '#0B446F' },
          blue: { 800: '#134977' },
          teal: { 700: '#1F7294', 600: '#247292', 500: '#2D88A0', 400: '#369DAE' },
          cyan: { 500: '#48C8CB', 400: '#59F3E7', 300: '#71E5E2' },
          mint: { 300: '#ACF9F3', 200: '#C9FBF7', 100: '#E3FFFD' },
          ink: '#1A2332', muted: '#6B7B8D', line: '#D9E2E8',
          surface: '#FFFFFF', 'surface-2': '#F4FBFB',
          'surface-dark': '#07283F', 'on-dark': '#EAF6F8',
          success: '#2ECC71', danger: '#E74C3C', warning: '#F4A734',
        },
      },
      fontFamily: {
        display: ['Montserrat', 'system-ui', 'sans-serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'cb-brand':  'linear-gradient(120deg, #0B446F 0%, #1F7294 38%, #2D88A0 60%, #48C8CB 100%)',
        'cb-bright': 'linear-gradient(120deg, #1F7294 0%, #48C8CB 55%, #71E5E2 100%)',
        'cb-hero':   'radial-gradient(120% 120% at 90% 10%, rgba(255,255,255,.3) 0%, rgba(255,255,255,0) 46%), linear-gradient(115deg, #07375c 0%, #115379 32%, #247292 62%, #369DAE 100%)',
        'cb-soft':   'radial-gradient(135% 120% at 100% 0%, rgba(89,243,231,.28) 0%, rgba(89,243,231,0) 40%), linear-gradient(135deg, #F4FFFE 0%, #E7FBFA 55%, #DCF6F8 100%)',
      },
      borderRadius: { cb: '14px', 'cb-lg': '20px', 'cb-xl': '28px' },
      boxShadow: {
        cb: '0 14px 36px -18px rgba(8,60,104,.45)',
        'cb-lg': '0 28px 70px -28px rgba(8,60,104,.55)',
      },
      maxWidth: { 'cb-container': '1200px' },
    },
  },
};
