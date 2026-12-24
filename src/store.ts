import { defineStore } from "pinia";
import {
	useIntervalFn,
	useLocalStorage as useStorage,
	useNow,
} from "@vueuse/core";
import { fetchLocationData, fetchWeatherForPosition } from "./utilities";

const now = useNow({ scheduler: (fn) => useIntervalFn(fn, 60 * 1000) });

function demoSunrise() {
	const date = new Date();
	date.setHours(6, 0, 0, 0);
	return date.getTime();
}

function demoSunset() {
	const date = new Date();
	date.setHours(20, 0, 0, 0);
	return date.getTime();
}

function resolveWeatherCode(code: number, snowfall: number, rain: number) {
	const isSnowCode = (code >= 71 && code <= 77) || (code >= 85 && code <= 86);
	const isRainCode = (code >= 51 && code <= 67) || (code >= 80 && code <= 82);
	if (!isSnowCode && snowfall > 0) return 71;
	if (!isSnowCode && !isRainCode && rain > 0) return 61;
	return code;
}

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
				temperature: useStorage("options/weather/v2/data/temperature", 18),
				code: useStorage("options/weather/v2/data/code", 63),
				sunrise: useStorage("options/weather/v2/data/sunrise", demoSunrise()),
				sunset: useStorage("options/weather/v2/data/sunset", demoSunset()),
			},
			updated: useStorage("options/weather/updated", 0),
			celsius: useStorage("options/weather/celsius", true),
			sunriseSunset: useStorage("options/weather/sunriseSunset", true),
			live: useStorage("options/weather/live", false),
		},
	}),
	getters: {
		timeIsDay(state) {
			const time = now.value.getTime();
			return (
				time > state.weather.data.sunrise && time < state.weather.data.sunset
			);
		},
	},
	actions: {
		async init() {
			if (!this.location.updated) await this.fetchLocation();
			await this.fetchWeather();
		},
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
		async fetchWeather() {
			console.log("[lavanda] Fetching weather...");

			const data = await fetchWeatherForPosition(
				this.location.data.latitude,
				this.location.data.longitude,
			).catch((error) => {
				console.warn(error);
				return null;
			});

			if (
				typeof data?.current?.temperature_2m === "number" &&
				typeof data.current.weather_code === "number" &&
				typeof data.current.snowfall === "number" &&
				typeof data.current.rain === "number" &&
				typeof data.daily?.sunrise?.[0] === "number" &&
				typeof data.daily?.sunset?.[0] === "number"
			) {
				console.log("[lavanda] Fetched weather.");

				this.weather.data.temperature = data.current.temperature_2m;
				this.weather.data.code = resolveWeatherCode(
					data.current.weather_code,
					data.current.snowfall,
					data.current.rain,
				);
				this.weather.data.sunrise = data.daily.sunrise[0] * 1000;
				this.weather.data.sunset = data.daily.sunset[0] * 1000;
				this.weather.updated = Date.now();
				this.weather.live = true;
			} else {
				this.weather.live = false;
				console.log("[lavanda] Using demo weather data.");
			}
		},
	},
});
