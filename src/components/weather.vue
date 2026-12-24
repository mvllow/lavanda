<script setup lang="ts">
import { computed } from "vue";
import { useStore } from "../store";
import { formatDate } from "../utilities";
import { CloudIcon } from "@heroicons/vue/20/solid";

const store = useStore();

store.fetchWeather();

const toFixedNumber = (number: number) => Number(number.toFixed());

const kelvin = store.weather.data.temperature;
const celsius = toFixedNumber(kelvin - 273.15);
const fahrenheit = toFixedNumber(celsius * (9 / 5) + 32);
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
		<CloudIcon class="mx-auto h-5 w-5" />

		<div>
			<p class="px-1 font-serif text-lg font-medium">
				<span class="after:absolute after:content-['°']">{{
					store.weather.celsius ? celsius : fahrenheit
				}}</span>
				&nbsp;&nbsp;in
				{{ store.weather.data.city }}
			</p>
			<p
				v-if="store.weather.conditions"
				class="px-1 font-serif text-lg font-medium italic opacity-70"
			>
				l'alba è alle {{ sunrise.value }}, il tramonto è alle {{ sunset.value }}
			</p>
			<p
				v-if="!store.weather.live"
				title="Dati live non disponibili."
				class="cursor-help px-1 text-[11px] font-medium text-muted underline decoration-dotted"
			>
				modalità demo
			</p>
		</div>
	</article>
</template>
