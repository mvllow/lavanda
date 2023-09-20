/** @type {import('tailwindcss').Config} */
export default {
	content: ["index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				base: "var(--color-base)",
				surface: "var(--color-surface)",
				overlay: "var(--color-overlay)",
				muted: "var(--color-muted)",
				subtle: "var(--color-subtle)",
				text: "var(--color-text)",
				danger: "var(--color-danger)",
				"on-danger": "var(--color-on-danger)",

				primary: "var(--color-primary)",
				"on-primary": "var(--color-on-primary)",

				lavender: "var(--color-lavender)",
				"lavender-dark": "var(--color-lavender-dark)",

				rose: "var(--color-rose)",
				"rose-dark": "var(--color-rose-dark)",

				lemon: "var(--color-lemon)",
				"lemon-dark": "var(--color-lemon-dark)",

				ocean: "var(--color-ocean)",
				"ocean-dark": "var(--color-ocean-dark)",

				sage: "var(--color-sage)",
				"sage-dark": "var(--color-sage-dark)",

				boheme: "var(--color-boheme)",
				"boheme-dark": "var(--color-boheme-dark)",
			},
			borderColor: {
				DEFAULT: "var(--color-overlay)",
			},
		},
	},
	plugins: [],
};
