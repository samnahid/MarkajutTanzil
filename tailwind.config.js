// Colours and fonts of the site. Run `npm run build` after changing classes in public/index.html.
module.exports = {
  content: ["./public/index.html"],
            theme: {
                extend: {
                    fontFamily: {
                        bengali: ['Hind Siliguri', 'sans-serif'],
                        outfit: ['Outfit', 'sans-serif'],
                        arabic: ['Amiri', 'serif'],
                    },
                    colors: {
                        // মারকাযুত তানযীল লোগোর ডিপ টিল-গ্রিন ও এমারেল্ড প্যালেট
                        tanzil: {
                            50: '#f0fdfa',
                            100: '#ccfbf1',
                            200: '#99f6e4',
                            500: '#14b8a6',
                            600: '#0d9488',
                            700: '#0f766e',
                            800: '#115e59',
                            900: '#0a4d4a', // মূল ডিপ টিল কালার
                            950: '#042f2e',
                        },
                        // মারকাযুত তানযীল লোগোর সোনালী/গোল্ড প্যালেট
                        gold: {
                            50: '#fbf8ee',
                            100: '#f5eed3',
                            200: '#ebdaa6',
                            300: '#dec274',
                            400: '#d1a847',
                            500: '#c88a2c', // মূল গোল্ড কালার
                            600: '#b07021',
                            700: '#8c531c',
                            800: '#73431d',
                        }
                    },
                    boxShadow: {
                        'soft': '0 12px 35px -8px rgba(10, 77, 74, 0.08)',
                        'tanzil-glow': '0 0 25px rgba(13, 148, 136, 0.22)',
                        'gold-glow': '0 0 25px rgba(200, 138, 44, 0.28)',
                    }
                }
            }
        };
