/** @type {import('tailwindcss').Config} */
export default {
	content: ["index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				primary: "var(--color-primary)",
				"on-primary": "var(--color-on-primary)",

				variant: "var(--color-variant)",
				"variant-dark": "var(--color-variant-dark)",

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
		},
	},
	plugins: [],
};
