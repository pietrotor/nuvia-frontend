/** @type {import('tailwindcss').Config} */
export default {
  // The design system ships its utilities under the `ed-` prefix, so app classes never
  // collide with its internals and tailwind-merge cannot dedupe across the two. `important`
  // is what lets a className passed to a design system component actually win.
  important: true,
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Same tokens the design system exposes as `:root` variables (HSL channels).
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        // Page behind cards — set via ThemeProvider `canvasColor`. Surfaces stay white.
        canvas: 'hsl(var(--canvas))',
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        // Soft non-status fill (notes, birthday). Never a button or status colour.
        highlight: {
          DEFAULT: 'hsl(var(--highlight))',
          foreground: 'hsl(var(--highlight-foreground))'
        },
        avatar: {
          DEFAULT: 'hsl(var(--avatar))',
          foreground: 'hsl(var(--avatar-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        success: {
          DEFAULT: 'hsl(var(--success))',
          foreground: 'hsl(var(--success-foreground))'
        },
        warning: {
          DEFAULT: 'hsl(var(--warning))',
          foreground: 'hsl(var(--warning-foreground))'
        },
        info: {
          DEFAULT: 'hsl(var(--info))',
          foreground: 'hsl(var(--info-foreground))'
        }
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      // Depth of the panel, in two steps. The hairline is part of the shadow instead of a
      // `border`, so an edge costs no layout and stays softer than `border-border`; a card
      // that opens something goes up one step under the pointer. Everything is tied to
      // `--foreground`, so the scale follows the theme instead of a fixed grey.
      //
      // The keys must not collide with a colour name: `shadow-card` would also match
      // `boxShadowColor: card`, and Tailwind emits both, leaving a white shadow.
      boxShadow: {
        surface:
          '0 0 0 1px hsl(var(--foreground) / 0.08), 0 1px 2px -1px hsl(var(--foreground) / 0.1), 0 8px 20px -14px hsl(var(--foreground) / 0.25)',
        'surface-raised':
          '0 0 0 1px hsl(var(--foreground) / 0.1), 0 10px 24px -10px hsl(var(--foreground) / 0.22)',
        // A surface that draws its own grid — the agenda — takes the depth without the
        // hairline: an outline around something already full of lines reads as a frame.
        panel:
          '0 1px 2px -1px hsl(var(--foreground) / 0.12), 0 14px 34px -22px hsl(var(--foreground) / 0.4)'
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
}
