import type { Config } from "tailwindcss"

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                background: "#1c171e",
                foreground: "#ffffff",
                brand: {
                    primary: "#c2210f",
                    accent: "#e87121",
                    tech: {
                        light: "#67a0c1",
                        deep: "#4968a9",
                    },
                },
            },
            fontFamily: {
                title: ["var(--font-cygrotesk)", "sans-serif"],
                sans: ["var(--font-neue-haas)", "sans-serif"],
            },
            letterSpacing: {
                premium: "-0.04em",
            },
        },
    },
    plugins: [],
}
export default config
