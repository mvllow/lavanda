import { defineStore } from "pinia";
import { useLocalStorage as useStorage } from "@vueuse/core";

export const useOptions = defineStore("options", {
	state: () => ({
		ui: {
			theme: useStorage("options/ui/theme", "lavender"),
			variant: useStorage("options/ui/variant", "system"),
		},
		time: {
			layout: useStorage("options/time/layout", "inline"),
			twentyfour: useStorage("options/time/twentyfour", true),
		},
	}),
	actions: {
		setTheme(theme: string) {
			this.ui.theme = theme;
			document.documentElement.setAttribute("data-theme", theme);
		},
		setVariant(variant: string) {
			this.ui.variant = variant;
			document.documentElement.setAttribute("data-variant", variant);
		},
	},
});
