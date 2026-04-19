/** @type {import('tailwindcss').Config} */
import typography from '@tailwindcss/typography';

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"SF Pro Display"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['"Noto Serif SC"', '"Source Han Serif SC"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.04)',
        'glass-hover': '0 12px 48px 0 rgba(0, 0, 0, 0.08)',
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: theme('colors.foreground'),
            maxWidth: '65ch',
            fontSize: '1.0625rem',
            lineHeight: '1.85',
            a: {
              color: theme('colors.primary.DEFAULT'),
              textDecoration: 'none',
              fontWeight: '500',
              borderBottom: `1px solid ${theme('colors.primary.DEFAULT')}40`,
              transition: 'all 0.2s ease',
              '&:hover': {
                borderBottomColor: theme('colors.primary.DEFAULT'),
              },
            },
            'h1, h2, h3, h4': {
              color: theme('colors.foreground'),
              fontFamily: theme('fontFamily.serif').join(', '),
              fontWeight: '700',
              letterSpacing: '-0.01em',
            },
            h2: {
              marginTop: '2.5em',
              marginBottom: '1em',
              paddingBottom: '0.3em',
              borderBottom: '1px solid hsl(var(--border))',
            },
            code: {
              color: theme('colors.primary.DEFAULT'),
              backgroundColor: 'hsl(var(--primary) / 0.08)',
              padding: '0.2em 0.4em',
              borderRadius: '0.375rem',
              fontWeight: '500',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
            blockquote: {
              borderLeftWidth: '3px',
              borderLeftColor: theme('colors.primary.DEFAULT'),
              backgroundColor: 'hsl(var(--muted) / 0.5)',
              padding: '1rem 1.5rem',
              borderRadius: '0 0.5rem 0.5rem 0',
              fontStyle: 'normal',
              color: 'hsl(var(--muted-foreground))',
              fontWeight: '400',
            },
            pre: {
              backgroundColor: '#18181b',
              color: '#e4e4e7',
              borderRadius: '0.75rem',
              padding: '1.25rem',
              boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.1)',
            },
            'pre code': {
              backgroundColor: 'transparent',
              color: 'inherit',
              padding: '0',
              fontWeight: '400',
            }
          },
        },
      }),
    },
  },
  plugins: [typography],
};