<script setup lang="ts">
import { computed } from "vue";
import { useNow } from "@vueuse/core";
import { useStore } from "../store";
import { formatDate } from "../utilities";

const store = useStore();
const now = useNow();

const hours = computed(() => {
	const format = store.time.twentyfour ? "H" : "h";
	return formatDate(
		now.value,
		store.time.layout === "stacked" ? `${format}${format}` : format,
	);
});
const minutes = computed(() => formatDate(now.value, "mm"));
const readableDate = computed(() => formatDate(now.value, "dddd, MMMM D"));
</script>

<template>
	<article
		class="flex flex-col items-center justify-center space-y-10 text-center"
	>
		<div v-if="store.time.layout === 'inline'">
			<p class="font-serif text-7xl font-bold tracking-wide">
				{{ hours }}:{{ minutes }}
			</p>
		</div>
		<div v-else class="border-4 border-on-primary p-4">
			<p
				class="font-serif text-7xl font-bold tabular-nums leading-tight tracking-wide"
			>
				{{ hours }}
				<br />
				{{ minutes }}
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
