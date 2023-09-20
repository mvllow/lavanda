<script setup lang="ts">
import { computed } from "vue";
import { useStore } from "../store";
import { formatNow } from "../utilities";

const store = useStore();

const hours = computed(() => {
	const format = store.time.twentyfour ? "H" : "h";
	return store.time.layout === "stacked"
		? formatNow(`${format}${format}`)
		: formatNow(format);
});
const minutes = computed(() => {
	return store.time.twentyfour ? formatNow("mm") : formatNow("mm");
});

const readableDate = formatNow("dddd, MMMM D");
</script>

<template>
	<article
		class="flex flex-col items-center justify-center space-y-10 text-center"
	>
		<div v-if="store.time.layout === 'inline'">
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

		<div>
			<p class="px-1 font-serif text-lg font-medium italic opacity-70">
				{{ store.timeIsDay ? "la mattina" : "in serata" }}
			</p>
			<p class="px-1 font-serif text-lg font-medium">
				{{ readableDate }}
			</p>
		</div>
	</article>
</template>
