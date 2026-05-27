import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class", "class"],
  theme: {
    extend: {
      colors: {
        background: "#0B090A",
        foreground: "#F5F3F4",
        primary: {
          DEFAULT: "#BA181B",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#161A1D",
          foreground: "#F5F3F4",
        },
        muted: {
          DEFAULT: "#161A1D",
          foreground: "#B1A7A6",
        },
        card: {
          DEFAULT: "#161A1D",
          foreground: "#F5F3F4",
        },
        popover: {
          DEFAULT: "#161A1D",
          foreground: "#F5F3F4",
        },
        border: "#660708",
        input: "#660708",
        ring: "#FF1F2D",
        destructive: {
          DEFAULT: "#FF1F2D",
          foreground: "#FFFFFF",
        },
        accent: {
          DEFAULT: "#660708",
          foreground: "#F5F3F4",
        },
        brand: {
          primary: "#BA181B",
          accent: "#FF1F2D",
          black: "#0B090A",
          carbon: "#161A1D",
          blood: "#660708",
          darkRed: "#A4161A",
          carmine: "#BA181B",
          silver: "#B1A7A6",
          smoke: "#F5F3F4",
          tech: {
            light: "#D3D3D3",
            deep: "#161A1D",
          },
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
      fontFamily: {
        title: [
          'var(--font-title, var(--font-unbounded, "Unbounded"))',
          "sans-serif",
        ],
        sans: [
          'var(--font-body, var(--font-raleway, "Raleway"))',
          "sans-serif",
        ],
      },
      letterSpacing: {
        premium: "-0.04em",
      },
      keyframes: {
        marquee: {
          from: {
            transform: "translateX(0)",
          },
          to: {
            transform: "translateX(calc(-100% - var(--gap)))",
          },
        },
        "marquee-vertical": {
          from: {
            transform: "translateY(0)",
          },
          to: {
            transform: "translateY(calc(-100% - var(--gap)))",
          },
        },
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        marquee: "marquee var(--duration, 40s) infinite linear",
        "marquee-vertical":
          "marquee-vertical var(--duration, 40s) linear infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
