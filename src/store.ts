import { defineStore } from "pinia";
import { useLocalStorage as useStorage, formatTimeAgo } from "@vueuse/core";
import {
	fetchLocationData,
	fetchWeatherForPosition,
	fetchWeatherForPostalCode,
	timeFromNow,
} from "./utilities";

export const useStore = defineStore("options", {
	state: () => ({
		ui: {
			theme: useStorage("options/ui/theme", "lavender"),
			variant: useStorage("options/ui/variant", "system"),
		},
		time: {
			layout: useStorage("options/time/layout", "inline"),
			twentyfour: useStorage("options/time/twentyfour", true),
		},
		location: {
			data: {
				latitude: useStorage("options/location/data/latitude", 37.33182),
				longitude: useStorage("options/location/data/longitude", -122.03118),
			},
			updated: useStorage("options/location/updated", 0),
		},
		weather: {
			data: {
				city: useStorage("options/weather/data/city", "Cupertino"),
				country: useStorage("options/weather/data/country", "US"),
				description: useStorage(
					"options/weather/data/description",
					"moderate rain",
				),
				temperature: useStorage("options/weather/data/temperature", 291),
				sunrise: useStorage("options/weather/data/sunrise", 1682860463 * 1000),
				sunset: useStorage("options/weather/data/sunset", 1682909766 * 1000),
			},
			updated: useStorage("options/weather/updated", 0),
			celsius: useStorage("options/weather/celsius", true),
			conditions: useStorage("options/weather/conditions", true),
			live: false,
		},
	}),
	getters: {
		timeIsDay(state) {
			if (state.weather.data) {
				const now = Date.now();
				return (
					now > state.weather.data.sunrise && now < state.weather.data.sunset
				);
			}
			return true;
		},
		timeUntilNextRefresh(state) {
			const minimumTimeBetweenRefresh = 5 * 1000; // 5 seconds
			const timeSinceLastRefresh = timeFromNow(state.weather.updated);
			return timeSinceLastRefresh + minimumTimeBetweenRefresh;
		},
		weatherIsRefreshable(): boolean {
			return Date.now() > this.timeUntilNextRefresh;
		},
	},
	actions: {
		reset() {
			localStorage.clear();
			location.reload();
		},
		setTheme(theme: string) {
			this.ui.theme = theme;
			document.documentElement.setAttribute("data-theme", theme);
		},
		setVariant(variant: string) {
			this.ui.variant = variant;
			document.documentElement.setAttribute("data-variant", variant);
		},
		async fetchLocation() {
			console.log("[lavanda] Fetching user location.");

			const data = await fetchLocationData().catch((error) =>
				console.warn(error),
			);
			if (data) {
				console.log(
					`[lavanda] Fetched user location: ${data.latitude}, ${data.longitude}.`,
				);
				this.location.data.latitude = data.latitude;
				this.location.data.longitude = data.longitude;
				this.location.updated = data.timestamp;
			}
		},
		async fetchWeather(postalCode?: string) {
			if (!this.weatherIsRefreshable) {
				console.log(
					`[lavanda] Weather was recently updated. Please try again ${formatTimeAgo(
						new Date(timeFromNow(this.timeUntilNextRefresh)),
						{ showSecond: true },
					)}.`,
				);

				return;
			}

			console.log("[lavanda] Fetching weather...");

			const data = postalCode
				? await fetchWeatherForPostalCode(postalCode)
				: await fetchWeatherForPosition(
						this.location.data.latitude,
						this.location.data.longitude,
				  );
			if (data?.name && data?.sys?.country && data?.main?.temp && data?.weather?.[0]) {
				console.log(
					`[lavanda] Fetched weather for ${data.name}, ${data.sys.country}.`,
				);

				this.weather.data.city = data.name;
				this.weather.data.country = data.sys.country;
				this.weather.data.description = data.weather[0].description;
				this.weather.data.temperature = data.main.temp;
				this.weather.data.sunrise = data.sys.sunrise * 1000;
				this.weather.data.sunset = data.sys.sunset * 1000;
				this.weather.updated = Date.now();
				this.weather.live = true;
			} else {
				this.weather.live = false;
				console.log("[lavanda] Using demo weather data.");
			}
		},
	},
});
