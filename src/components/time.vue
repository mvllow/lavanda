<script setup lang="ts">
import { computed } from "vue";
import { useDateFormat, useNow } from "@vueuse/core";
import { useOptions } from "../store";

const options = useOptions();

function formatNow(format: string) {
	return useDateFormat(useNow(), format);
}

const hours = computed(() => {
	const format = options.time.twentyfour ? "H" : "h";
	return options.time.layout === "stacked"
		? formatNow(`${format}${format}`)
		: formatNow(format);
});
const minutes = computed(() => {
	return options.time.twentyfour ? formatNow("mm") : formatNow("mm");
});

const readableDate = formatNow("dddd, MMMM D");
</script>

<template>
	<article class="flex flex-col items-center justify-center space-y-10">
		<div v-if="options.time.layout === 'inline'">
			<p class="font-serif text-7xl font-bold tracking-wide">
				{{ hours.value }}:{{ minutes.value }}
			</p>
		</div>
		<div v-else class="border-4 border-on-primary p-4">
			<p
				class="font-serif text-7xl font-bold tabular-nums leading-tight tracking-wide"
			>
				{{ hours.value }}
				<br />
				{{ minutes.value }}
			</p>
		</div>

		<p class="px-1 font-serif text-lg font-medium italic">
			{{ readableDate }}
		</p>
	</article>
</template>
