import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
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
				border: '0 0% 90%',
				input: '0 0% 90%',
				ring: '30 20% 40%',
				background: '0 0% 100%',
				foreground: '30 10% 20%',
				primary: {
					DEFAULT: '30 20% 40%',
					foreground: '0 0% 100%'
				},
				secondary: {
					DEFAULT: '30 15% 95%',
					foreground: '30 10% 20%'
				},
				destructive: {
					DEFAULT: '0 70% 50%',
					foreground: '0 0% 100%'
				},
				muted: {
					DEFAULT: '30 15% 97%',
					foreground: '30 10% 45%'
				},
				accent: {
					DEFAULT: '35 40% 85%',
					foreground: '30 10% 20%'
				},
				popover: {
					DEFAULT: '0 0% 100%',
					foreground: '30 10% 20%'
				},
				card: {
					DEFAULT: '0 0% 100%',
					foreground: '30 10% 20%'
				},
				sidebar: {
					DEFAULT: '0 0% 98%',
					foreground: '30 10% 30%',
					primary: '30 20% 40%',
					'primary-foreground': '0 0% 100%',
					accent: '30 15% 95%',
					'accent-foreground': '30 10% 20%',
					border: '0 0% 92%',
					ring: '30 20% 40%'
				}
			},
			borderRadius: {
				lg: '0.5rem',
				md: '0.375rem',
				sm: '0.25rem'
			},
			keyframes: {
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
				},
				'fade-in': {
					from: {
						opacity: '0',
						transform: 'translateY(10px)'
					},
					to: {
						opacity: '1',
						transform: 'translateY(0)'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.6s ease-out'
			},
			fontFamily: {
				sans: ['Inter', 'system-ui', 'sans-serif'],
				serif: ['Noto Serif JP', 'serif']
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;