/** @type {import('tailwindcss').Config} */
// Every value here points at a CSS custom property in src/styles/tokens.css,
// so the token file stays the single source of truth.
export default {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
    theme: {
        extend: {
            fontFamily: {
                control: "var(--font-control)",
                compressed: "var(--font-control-compressed)",
                // legacy aliases used across older pages
                primary: "var(--font-control)",
                secondary: "var(--font-control)",
                sans: "var(--font-control)",
                inter: "var(--font-control)",
            },
            fontSize: {
                caption: ["var(--text-caption)", { lineHeight: "var(--leading-caption)" }],
                body: ["var(--text-body)", { lineHeight: "var(--leading-body)" }],
                subheading: ["var(--text-subheading)", { lineHeight: "var(--leading-subheading)" }],
                heading: ["var(--text-heading)", { lineHeight: "var(--leading-heading)" }],
                "heading-lg": ["var(--text-heading-lg)", { lineHeight: "var(--leading-heading-lg)" }],
                display: ["var(--text-display)", { lineHeight: "var(--leading-display)" }],
            },
            fontWeight: {
                regular: "var(--font-weight-regular)",
                medium: "var(--font-weight-medium)",
                black: "var(--font-weight-black)",
            },
            maxWidth: {
                page: "var(--page-max-width)",
            },
            spacing: {
                tap: "var(--tap-min)",
                section: "var(--section-gap)",
                card: "var(--card-padding)",
                topbar: "var(--topbar-h)",
                tabbar: "var(--tabbar-h)",
            },
            borderRadius: {
                md: "var(--radius-md)",
                lg: "var(--radius-lg)",
                xl: "var(--radius-xl)",
                card: "var(--radius-cards)",
                pill: "var(--radius-pills)",
                image: "var(--radius-images)",
                input: "var(--radius-inputs)",
                button: "var(--radius-buttons)",
            },
            colors: {
                whiteout: "rgb(var(--rgb-whiteout) / <alpha-value>)",
                haze: "rgb(var(--rgb-haze) / <alpha-value>)",
                ink: "rgb(var(--rgb-ink) / <alpha-value>)",
                void: "rgb(var(--rgb-void) / <alpha-value>)",
                twilight: "rgb(var(--rgb-twilight) / <alpha-value>)",
                signal: "rgb(var(--rgb-signal) / <alpha-value>)",
                live: {
                    DEFAULT: "rgb(var(--rgb-live) / <alpha-value>)",
                    deep: "rgb(var(--rgb-live-deep) / <alpha-value>)",
                },
                raised: "rgb(var(--rgb-ink) / <alpha-value>)",
                "raised-2": "rgb(var(--rgb-raised-2) / <alpha-value>)",
                line: "var(--line)",
                "line-strong": "var(--line-strong)",
                fg: {
                    DEFAULT: "var(--text-primary)",
                    2: "var(--text-secondary)",
                    3: "var(--text-tertiary)",
                },
                // shadcn compatibility
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
                sidebar: {
                    DEFAULT: "hsl(var(--sidebar-background))",
                    foreground: "hsl(var(--sidebar-foreground))",
                    primary: "hsl(var(--sidebar-primary))",
                    "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
                    accent: "hsl(var(--sidebar-accent))",
                    "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
                    border: "hsl(var(--sidebar-border))",
                    ring: "hsl(var(--sidebar-ring))",
                },
            },
        },
    },
    plugins: [],
}
