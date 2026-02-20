import typography from '@tailwindcss/typography';
import containerQueries from '@tailwindcss/container-queries';
import animate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: ['index.html', 'src/**/*.{js,ts,jsx,tsx,html,css}'],
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px'
            }
        },
        extend: {
            colors: {
                border: 'oklch(var(--border))',
                input: 'oklch(var(--input))',
                ring: 'oklch(var(--ring) / <alpha-value>)',
                background: 'oklch(var(--background))',
                foreground: 'oklch(var(--foreground))',
                primary: {
                    DEFAULT: 'oklch(var(--primary) / <alpha-value>)',
                    foreground: 'oklch(var(--primary-foreground))'
                },
                secondary: {
                    DEFAULT: 'oklch(var(--secondary) / <alpha-value>)',
                    foreground: 'oklch(var(--secondary-foreground))'
                },
                destructive: {
                    DEFAULT: 'oklch(var(--destructive) / <alpha-value>)',
                    foreground: 'oklch(var(--destructive-foreground))'
                },
                muted: {
                    DEFAULT: 'oklch(var(--muted) / <alpha-value>)',
                    foreground: 'oklch(var(--muted-foreground) / <alpha-value>)'
                },
                accent: {
                    DEFAULT: 'oklch(var(--accent) / <alpha-value>)',
                    foreground: 'oklch(var(--accent-foreground))'
                },
                popover: {
                    DEFAULT: 'oklch(var(--popover))',
                    foreground: 'oklch(var(--popover-foreground))'
                },
                card: {
                    DEFAULT: 'oklch(var(--card))',
                    foreground: 'oklch(var(--card-foreground))'
                },
                chart: {
                    1: 'oklch(var(--chart-1))',
                    2: 'oklch(var(--chart-2))',
                    3: 'oklch(var(--chart-3))',
                    4: 'oklch(var(--chart-4))',
                    5: 'oklch(var(--chart-5))'
                },
                terracotta: {
                    50: 'oklch(0.95 0.02 25)',
                    100: 'oklch(0.90 0.04 25)',
                    200: 'oklch(0.80 0.08 25)',
                    300: 'oklch(0.70 0.12 25)',
                    400: 'oklch(0.64 0.14 25)',
                    500: 'oklch(0.58 0.15 25)',
                    600: 'oklch(0.52 0.14 25)',
                    700: 'oklch(0.45 0.12 25)',
                    800: 'oklch(0.38 0.10 25)',
                    900: 'oklch(0.30 0.08 25)',
                },
                sage: {
                    50: 'oklch(0.95 0.02 145)',
                    100: 'oklch(0.90 0.04 145)',
                    200: 'oklch(0.82 0.06 145)',
                    300: 'oklch(0.75 0.08 145)',
                    400: 'oklch(0.68 0.10 145)',
                    500: 'oklch(0.60 0.11 145)',
                    600: 'oklch(0.52 0.10 145)',
                    700: 'oklch(0.45 0.09 145)',
                    800: 'oklch(0.38 0.07 145)',
                    900: 'oklch(0.30 0.05 145)',
                },
                cream: {
                    50: 'oklch(0.99 0.01 65)',
                    100: 'oklch(0.97 0.02 65)',
                    200: 'oklch(0.94 0.03 65)',
                    300: 'oklch(0.90 0.05 65)',
                    400: 'oklch(0.85 0.06 65)',
                    500: 'oklch(0.80 0.07 65)',
                    600: 'oklch(0.72 0.08 65)',
                    700: 'oklch(0.62 0.07 65)',
                    800: 'oklch(0.50 0.06 65)',
                    900: 'oklch(0.40 0.05 65)',
                }
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            boxShadow: {
                xs: '0 1px 2px 0 rgba(0,0,0,0.05)',
                soft: '0 2px 8px -2px rgba(0,0,0,0.1)',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
                display: ['Lexend', 'Inter', 'system-ui', 'sans-serif'],
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' }
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' }
                }
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out'
            }
        }
    },
    plugins: [typography, containerQueries, animate]
};
