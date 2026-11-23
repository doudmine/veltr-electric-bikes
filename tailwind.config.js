/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: 'rgb(var(--color-obsidian-rgb) / <alpha-value>)',
        graphite: 'rgb(var(--color-graphite-rgb) / <alpha-value>)',
        lime: 'rgb(var(--color-lime-rgb) / <alpha-value>)',
        'warm-white': 'rgb(var(--color-warm-white-rgb) / <alpha-value>)',
        'muted-grey': 'rgb(var(--color-muted-grey-rgb) / <alpha-value>)',
        ink: 'rgb(var(--color-ink-rgb) / <alpha-value>)',
        surface: 'rgb(var(--color-surface-rgb) / <alpha-value>)',
        line: 'var(--color-line)',
        'line-strong': 'var(--color-line-strong)',
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', 'sans-serif'],
        body: ['"Inter Variable"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      fontSize: {
        display: ['clamp(3.25rem, 9.5vw, 9rem)', { lineHeight: '0.86', letterSpacing: '-0.055em' }],
        h1: ['clamp(2.75rem, 7vw, 6.5rem)', { lineHeight: '0.94', letterSpacing: '-0.045em' }],
        h2: ['clamp(2rem, 4.5vw, 4rem)', { lineHeight: '1.02', letterSpacing: '-0.035em' }],
        h3: ['clamp(1.5rem, 2.5vw, 2.25rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        lead: ['clamp(1.125rem, 1.6vw, 1.5rem)', { lineHeight: '1.5' }],
        label: ['0.6875rem', { lineHeight: '1.2', letterSpacing: '0.16em' }],
      },
      maxWidth: {
        shell: '1600px',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
