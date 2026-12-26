/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./resources/**/*.blade.php",
    "./resources/**/*.js",
    "./resources/**/*.jsx",
  ],
  theme: {
    extend: {
      // Charte DarEvent (style annuaire événementiel professionnel)
      colors: {
        // Alias historiques remappés vers la nouvelle charte
        'vert-fonce': '#1E242B',
        'vert-moyen': '#2C343F',
        'terracotta': '#C81E51',
        'ocre': '#A61742',
        'ivoire': '#FFFFFF',
        'ivoire-fonce': '#F5F6F8',
        'charbon': '#1A1D24',
        'gris-texte': '#666E7C',
        'gris-bordure': '#E1E4EA',
        'vert-succes': '#15803D',
        'orange-attention': '#D97706',
        'rouge-occupe': '#B91C1C',

        // Nouveaux tokens explicites DarEvent
        'de-bg': '#FFFFFF',
        'de-bg-muted': '#F5F6F8',
        'de-surface-alt': '#EEF0F4',
        'de-border': '#E1E4EA',
        'de-border-strong': '#CBD1DC',
        'de-heading': '#1A1D24',
        'de-text': '#2E333D',
        'de-text-muted': '#666E7C',
        'de-primary': '#C81E51',
        'de-primary-hover': '#A61742',
        'de-primary-soft': '#FDF0F4',
        'de-dark': '#1E242B',
        'de-dark-muted': '#2C343F',
        'de-success': '#15803D',
        'de-success-soft': '#F0FDF4',
        'de-warning': '#D97706',
        'de-warning-text': '#B45309',
        'de-warning-soft': '#FFFBEB',
        'de-danger': '#B91C1C',
        'de-danger-soft': '#FEF2F2',
        'de-star': '#F59E0B',
      },
      fontFamily: {
        'titre': ['Montserrat', 'system-ui', '-apple-system', 'sans-serif'],
        'texte': ['"Open Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'de-card': '0 2px 10px rgba(26, 29, 36, 0.06)',
        'de-card-hover': '0 8px 22px rgba(26, 29, 36, 0.11)',
      },
      borderRadius: {
        'de': '6px',
        'de-lg': '8px',
      },
    },
  },
  plugins: [],
}
