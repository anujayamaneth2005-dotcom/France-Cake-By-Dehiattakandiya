/**
 * Shared Tailwind CSS CDN Configuration for France Cake By Dehiattakandiya
 * Loaded immediately after https://cdn.tailwindcss.com on every page.
 */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFBF7',
          100: '#FAF6F0',
          200: '#F3ECE1',
          300: '#E8DCCB',
        },
        cocoa: {
          700: '#4A342B',
          800: '#33221C',
          900: '#241814',
          950: '#170E0B',
        },
        gold: {
          300: '#E3C796',
          400: '#D4B072',
          500: '#C59B5F',
          600: '#A67C42',
        },
        rose: {
          100: '#F8ECEC',
          200: '#EED6D6',
          300: '#DFB6B6',
          400: '#C98E8E',
        },
        sage: {
          100: '#EEF2EC',
          400: '#8FA38A',
          600: '#5D7058',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(36, 24, 20, 0.08)',
        'luxe': '0 20px 50px -12px rgba(36, 24, 20, 0.16)',
        'gold': '0 10px 30px -8px rgba(197, 155, 95, 0.35)',
      },
      backgroundImage: {
        'grain': "radial-gradient(rgba(36, 24, 20, 0.03) 1px, transparent 0)",
      }
    }
  }
};
