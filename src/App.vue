<script setup lang="ts">
import Time from "./components/time.vue";
import Weather from "./components/weather.vue";
import Options from "./components/options.vue";
import { useStore } from "./store";

const store = useStore();
store.init();
</script>

<template>
	<main class="relative grid min-h-screen grid-rows-[1fr,auto] p-10">
		<div class="self-center">
			<Time />
		</div>

		<Weather />
	</main>

	<Options />
</template>
