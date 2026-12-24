import { useDateFormat } from "@vueuse/core";

interface OpenMeteoWeather {
	current: {
		temperature_2m: number;
		weather_code: number;
		snowfall: number;
		rain: number;
	};
	daily: {
		sunrise: number[];
		sunset: number[];
	};
}

async function fetchLocationData() {
	if (navigator.permissions) {
		const result = await navigator.permissions
			.query({ name: "geolocation" })
			.catch(() => null);
		if (result?.state === "denied")
			throw new Error("Unable to request geolocation");
	}

	return new Promise<{
		latitude: number;
		longitude: number;
		timestamp: number;
	}>((resolve, reject) => {
		navigator.geolocation.getCurrentPosition(
			({ coords: { latitude, longitude }, timestamp }) =>
				resolve({ latitude, longitude, timestamp }),
			(error) => reject(error.message),
		);
	});
}

async function fetchWeatherForPosition(latitude: number, longitude: number) {
	const baseUrl = "https://api.open-meteo.com/v1/forecast";
	const query = [
		`latitude=${latitude}`,
		`longitude=${longitude}`,
		"current=temperature_2m,weather_code,snowfall,rain",
		"daily=sunrise,sunset",
		"timezone=auto",
		"forecast_days=1",
		"timeformat=unixtime",
	].join("&");

	const response = await fetch(`${baseUrl}?${query}`);
	if (!response.ok) return null;

	return (await response.json()) as OpenMeteoWeather;
}

function formatDate(date: number | string | Date, format: string) {
	return useDateFormat(date, format).value;
}

export { fetchLocationData, fetchWeatherForPosition, formatDate };
