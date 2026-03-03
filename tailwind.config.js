/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        display: ['var(--font-display)', 'serif'],
      },
      colors: {
        primary: 'var(--color-text-primary)',
        secondary: 'var(--color-text-secondary)',
        tertiary: 'var(--color-text-tertiary)',
        inverse: 'var(--color-text-inverse)',
        brand: 'var(--color-brand)',
        'brand-strong': 'var(--color-brand-strong)',
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        danger: 'var(--color-danger)',
        info: 'var(--color-info)',
        disabled: 'var(--color-disabled)',
        'transparent-12': 'var(--color-overlay-12)',
        bg: {
          primary: 'var(--color-bg-primary)',
          secondary: 'var(--color-bg-secondary)',
          tertiary: 'var(--color-bg-tertiary)',
          panel: 'var(--color-bg-panel)',
          muted: 'var(--color-bg-muted)',
          info: 'var(--color-bg-info)',
          warning: 'var(--color-bg-warning)',
          success: 'var(--color-bg-success)',
          danger: 'var(--color-bg-danger)',
        },
        border: {
          primary: 'var(--color-border-primary)',
          secondary: 'var(--color-border-secondary)',
          strong: 'var(--color-border-strong)',
        },
      },
      boxShadow: {
        soft: '0 18px 40px rgba(34, 26, 16, 0.08)',
        lift: '0 24px 50px rgba(34, 26, 16, 0.12)',
      },
      fontSize: {
        'body-sm': ['0.875rem', { lineHeight: '1.45' }],
        'body-md': ['1rem', { lineHeight: '1.6' }],
        'heading-sm': ['1rem', { lineHeight: '1.35' }],
        'heading-md': ['1.25rem', { lineHeight: '1.2' }],
        'heading-lg': ['1.625rem', { lineHeight: '1.15' }],
        'heading-2xl': ['2.25rem', { lineHeight: '1.05' }],
        'display-card': ['1.75rem', { lineHeight: '1.02' }],
        'display-title': ['2.625rem', { lineHeight: '0.98' }],
        'display-hero': ['clamp(3rem, 8vw, 5.75rem)', { lineHeight: '0.92' }],
      },
      borderRadius: {
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      maxWidth: {
        '4xl': '56rem',
        '5xl': '64rem',
        '6xl': '72rem',
        '7xl': '80rem',
      },
    },
  },
  plugins: [],
};
