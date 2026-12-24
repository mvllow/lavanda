<script setup lang="ts">
import { computed } from "vue";
import {
	Cloud,
	CloudDrizzle,
	CloudFog,
	CloudLightning,
	CloudMoon,
	CloudRain,
	CloudSnow,
	CloudSun,
	Moon,
	Sun,
} from "lucide-vue-next";
import { useStore } from "../store";
import { formatDate } from "../utilities";

const conditions: Record<number, string> = {
	0: "sereno",
	1: "perlopiù sereno",
	2: "parzialmente nuvoloso",
	3: "coperto",
	45: "nebbia",
	48: "nebbia con brina",
	51: "pioviggine leggera",
	53: "pioviggine moderata",
	55: "pioviggine intensa",
	56: "pioviggine gelata leggera",
	57: "pioviggine gelata intensa",
	61: "pioggia leggera",
	63: "pioggia moderata",
	65: "pioggia forte",
	66: "pioggia gelata leggera",
	67: "pioggia gelata forte",
	71: "neve leggera",
	73: "neve moderata",
	75: "neve forte",
	77: "granuli di neve",
	80: "rovesci leggeri",
	81: "rovesci moderati",
	82: "rovesci violenti",
	85: "rovesci di neve leggeri",
	86: "rovesci di neve forti",
	95: "temporale",
	96: "temporale con grandine leggera",
	97: "temporale forte",
	99: "temporale con grandine forte",
};

const store = useStore();

const toFixedNumber = (number: number) => Number(number.toFixed());

const temperature = computed(() => {
	const celsius = toFixedNumber(store.weather.data.temperature);
	return store.weather.celsius
		? celsius
		: toFixedNumber(celsius * (9 / 5) + 32);
});

const icon = computed(() => {
	const isDay = store.timeIsDay;
	const code = store.weather.data.code;

	if (code <= 1) return isDay ? Sun : Moon;
	if (code === 2) return isDay ? CloudSun : CloudMoon;
	if (code === 3) return Cloud;
	if (code === 45 || code === 48) return CloudFog;
	if (code >= 51 && code <= 57) return CloudDrizzle;
	if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82))
		return CloudRain;
	if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86))
		return CloudSnow;
	if (code >= 95) return CloudLightning;
	return Cloud;
});

const condition = computed(() => conditions[store.weather.data.code] ?? "");

const sunrise = computed(() =>
	formatDate(
		store.weather.data.sunrise,
		store.time.twentyfour ? "H:mm" : "h:mm",
	),
);
const sunset = computed(() =>
	formatDate(
		store.weather.data.sunset,
		store.time.twentyfour ? "H:mm" : "h:mm",
	),
);
</script>

<template>
	<article class="flex flex-col gap-3 text-center">
		<component :is="icon" class="mx-auto h-5 w-5" />

		<div>
			<p class="px-1 font-serif text-lg font-medium">
				{{ temperature }}°
				<span v-if="condition" class="italic">{{ condition }}</span>
			</p>
			<p
				v-if="store.weather.sunriseSunset"
				class="px-1 font-serif text-lg font-medium italic opacity-70"
			>
				l'alba è alle {{ sunrise }}, il tramonto è alle {{ sunset }}
			</p>
			<a
				v-if="store.weather.live"
				href="https://open-meteo.com/"
				target="_blank"
				rel="noopener noreferrer"
				class="px-1 text-[11px] font-medium text-muted underline underline-offset-2"
			>
				Dati meteo da Open-Meteo.com
			</a>
			<p
				v-else
				title="Dati live non disponibili."
				class="cursor-help px-1 text-[11px] font-medium text-muted underline decoration-dotted underline-offset-2"
			>
				modalità demo
			</p>
		</div>
	</article>
</template>
