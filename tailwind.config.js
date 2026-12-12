/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        // Sampled from _fb-pack/images/profile.jpg (the logo) unless noted.
        ink: '#1c162d',          // logo background, 67% of the file: body text and dark sections
        'ink-soft': '#4a4560',   // ink tinted lighter for secondary text (8:1 on surface)
        brand: '#088ac8',        // logo "CONSERVATORY" lettering and glazing: accents on dark
        'brand-deep': '#175787', // logo glazing shadow: links and small text on light grounds
        action: '#c93a00',       // logo "CONVERSIONS" #fb4703 darkened to pass 4.5:1 with surface text: quote buttons only
        'action-hover': '#a83000',
        'action-bright': '#fb4703', // logo orange as sampled: thin rules and focus rings on dark
        surface: '#f6f3ee',      // warm off-white, tinted from the cover photo's render
        'surface-2': '#e8edf2',  // banner sky #a7c9e7 / #f4f6f5 mixed down: alternate sections
        line: '#d6d1c8',
      },
      fontFamily: {
        display: ['"Saira Condensed"', 'Arial Narrow', 'sans-serif'],
        body: ['"Libre Franklin Variable"', 'Arial', 'sans-serif'],
      },
      maxWidth: { wrap: '1220px' },
    },
  },
  plugins: [],
};
