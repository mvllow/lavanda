import { useDateFormat, useNow } from "@vueuse/core";

async function fetchLocationData() {
	return new Promise<{
		latitude: number;
		longitude: number;
		timestamp: number;
	}>((resolve, reject) => {
		navigator.permissions.query({ name: "geolocation" }).then((result) => {
			if (result.state !== "granted" && result.state !== "prompt") {
				reject("Unable to request geolocation");
			}

			navigator.geolocation.getCurrentPosition(
				({ coords: { latitude, longitude }, timestamp }) =>
					resolve({ latitude, longitude, timestamp }),
				(error) => reject(error.message),
			);
		});
	});
}

async function fetchWeatherData(
	query: string,
	appid = import.meta.env.VITE_OWM_KEY ?? "",
) {
	if (!appid) return null;

	const baseUrl = "https://api.openweathermap.org/data/2.5/weather";
	const response = await fetch(`${baseUrl}?${query}&appid=${appid}`);
	if (!response.ok) return null;

	return response.json();
}

async function fetchWeatherForPosition(
	latitude = 37.33182,
	longitude = -122.03118,
) {
	return await fetchWeatherData(`lat=${latitude}&lon=${longitude}`);
}

async function fetchWeatherForPostalCode(postalCode: string) {
	return await fetchWeatherData(`zip=${postalCode}`);
}

function timeFromNow(time: number) {
	const now = Date.now();
	return now - (now - time);
}

function formatDate(date: number | string | Date, format: string) {
	return useDateFormat(date, format);
}

function formatNow(format: string) {
	return useDateFormat(useNow(), format);
}

export {
	fetchLocationData,
	fetchWeatherForPosition,
	fetchWeatherForPostalCode,
	timeFromNow,
	formatDate,
	formatNow,
};
