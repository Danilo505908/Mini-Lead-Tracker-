import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        "surface-container": "#e8eff3",
        "outline": "#717c82",
        "secondary-fixed": "#d3e4fe",
        "tertiary-fixed-dim": "#e79400",
        "on-tertiary-container": "#4a2c00",
        "on-primary": "#f8f7ff",
        "secondary-container": "#d3e4fe",
        "on-secondary-container": "#435368",
        "on-secondary": "#f7f9ff",
        "inverse-primary": "#618bff",
        "surface-container-highest": "#d9e4ea",
        "on-error": "#fff7f6",
        "on-background": "#2a3439",
        "primary-container": "#dbe1ff",
        "on-tertiary-fixed": "#2a1700",
        "primary-fixed": "#dbe1ff",
        "background": "#f7f9fb",
        "tertiary-dim": "#764900",
        "on-secondary-fixed-variant": "#4d5d73",
        "error": "#9f403d",
        "surface": "#f7f9fb",
        "on-primary-container": "#0048bf",
        "inverse-surface": "#0b0f10",
        "inverse-on-surface": "#9a9d9f",
        "secondary": "#506076",
        "surface-container-low": "#f0f4f7",
        "on-secondary-fixed": "#314055",
        "on-surface": "#2a3439",
        "on-tertiary": "#fff7f3",
        "on-surface-variant": "#566166",
        "on-primary-fixed": "#003798",
        "surface-variant": "#d9e4ea",
        "primary-dim": "#0048c1",
        "on-primary-fixed-variant": "#0050d4",
        "outline-variant": "#a9b4b9",
        "surface-tint": "#0053db",
        "surface-dim": "#cfdce3",
        "error-dim": "#4e0309",
        "secondary-dim": "#44546a",
        "tertiary-fixed": "#f8a010",
        "on-tertiary-fixed-variant": "#563400",
        "tertiary-container": "#f8a010",
        "surface-container-lowest": "#ffffff",
        "error-container": "#fe8983",
        "on-error-container": "#752121",
        "primary": "#0053db",
        "surface-bright": "#f7f9fb",
        "secondary-fixed-dim": "#c5d6f0",
        "primary-fixed-dim": "#c7d3ff",
        "surface-container-high": "#e1e9ee",
        "tertiary": "#865400"
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      fontFamily: {
        "headline": ["Inter", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "label": ["Inter", "sans-serif"]
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ]
};

export default config;
