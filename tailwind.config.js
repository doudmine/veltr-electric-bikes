/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: 'var(--color-obsidian)',
        graphite: 'var(--color-graphite)',
        lime: 'var(--color-lime)',
        'warm-white': 'var(--color-warm-white)',
        'muted-grey': 'var(--color-muted-grey)',
        ink: 'var(--color-ink)',
        surface: 'var(--color-surface)',
        line: 'var(--color-line)',
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', 'sans-serif'],
        body: ['"Inter Variable"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      fontSize: {
        display: ['clamp(3.25rem, 11vw, 10.5rem)', { lineHeight: '0.86', letterSpacing: '-0.055em' }],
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
