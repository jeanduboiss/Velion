import type { Config } from "tailwindcss"

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: ['class', "class"],
    theme: {
    	extend: {
    		colors: {
    			background: '#000000',
    			foreground: '#ffffff',
    			primary: {
    				DEFAULT: '#c2210f',
    				foreground: '#ffffff'
    			},
    			secondary: {
    				DEFAULT: '#2a2430',
    				foreground: '#e0dde3'
    			},
    			muted: {
    				DEFAULT: '#2a2430',
    				foreground: '#a1a1aa'
    			},
    			card: {
    				DEFAULT: '#221d25',
    				foreground: '#ffffff'
    			},
    			popover: {
    				DEFAULT: '#221d25',
    				foreground: '#ffffff'
    			},
    			border: '#333333',
    			input: '#333333',
    			ring: '#c2210f',
    			destructive: {
    				DEFAULT: '#ef4444',
    				foreground: '#ffffff'
    			},
    			accent: {
    				DEFAULT: '#2a2430',
    				foreground: '#ffffff'
    			},
    			// Public site tokens, defined per theme in src/app/site.css
    			paper: 'rgb(var(--paper) / <alpha-value>)',
    			panel: 'rgb(var(--panel) / <alpha-value>)',
    			raised: 'rgb(var(--raised) / <alpha-value>)',
    			ink: 'rgb(var(--ink) / <alpha-value>)',
    			soft: 'rgb(var(--soft) / <alpha-value>)',
    			action: 'rgb(var(--action) / <alpha-value>)',
    			'action-hover': 'rgb(var(--action-hover) / <alpha-value>)',
    			accented: 'rgb(var(--accented) / <alpha-value>)',
    			spark: 'rgb(var(--spark) / <alpha-value>)',
    			field: 'rgb(var(--field) / <alpha-value>)',
    			brand: {
    				primary: '#c2210f',
    				accent: '#e87121',
    				tech: {
    					light: '#67a0c1',
    					deep: '#4968a9'
    				}
    			},
    			sidebar: {
    				DEFAULT: 'hsl(var(--sidebar-background))',
    				foreground: 'hsl(var(--sidebar-foreground))',
    				primary: 'hsl(var(--sidebar-primary))',
    				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
    				accent: 'hsl(var(--sidebar-accent))',
    				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
    				border: 'hsl(var(--sidebar-border))',
    				ring: 'hsl(var(--sidebar-ring))'
    			}
    		},
    		opacity: {
    			12: '0.12'
    		},
    		fontFamily: {
    			title: [
    				'var(--font-title, var(--font-unbounded, "Unbounded"))',
    				'sans-serif'
    			],
    			sans: [
    				'var(--font-body, var(--font-raleway, "Raleway"))',
    				'sans-serif'
    			]
    		},
    		letterSpacing: {
    			premium: '-0.04em'
    		},
    		keyframes: {
    			marquee: {
    				from: {
    					transform: 'translateX(0)'
    				},
    				to: {
    					transform: 'translateX(calc(-100% - var(--gap)))'
    				}
    			},
    			'marquee-vertical': {
    				from: {
    					transform: 'translateY(0)'
    				},
    				to: {
    					transform: 'translateY(calc(-100% - var(--gap)))'
    				}
    			},
    			'accordion-down': {
    				from: {
    					height: '0'
    				},
    				to: {
    					height: 'var(--radix-accordion-content-height)'
    				}
    			},
    			'accordion-up': {
    				from: {
    					height: 'var(--radix-accordion-content-height)'
    				},
    				to: {
    					height: '0'
    				}
    			}
    		},
    		animation: {
    			marquee: 'marquee var(--duration, 40s) infinite linear',
    			'marquee-vertical': 'marquee-vertical var(--duration, 40s) linear infinite',
    			'accordion-down': 'accordion-down 0.2s ease-out',
    			'accordion-up': 'accordion-up 0.2s ease-out'
    		}
    	}
    },
    plugins: [require('@tailwindcss/typography')],
}
export default config
