<script setup lang="ts">
import { ref } from "vue";
import { onClickOutside } from "@vueuse/core";
import {
	ArrowPathIcon,
	Cog6ToothIcon,
	ComputerDesktopIcon,
	MoonIcon,
	SunIcon,
} from "@heroicons/vue/24/outline";
import Switch from "./switch.vue";
import { useStore } from "../store";

const store = useStore();

const themes = ["lavender", "rose", "lemon", "ocean", "sage", "boheme"];
const variants = [
	{ name: "light", label: "chiaro", icon: SunIcon },
	{ name: "dark", label: "scuro", icon: MoonIcon },
	{ name: "system", label: "sistema", icon: ComputerDesktopIcon },
];

function previewTheme(name: string) {
	document.documentElement.setAttribute("data-theme", name);
}

async function refreshLocation() {
	await store.fetchLocation();
	await store.fetchWeather();
}

const show = ref(false);
const target = ref(null);

onClickOutside(target, () => (show.value = false));
</script>

<template>
	<button
		@click="() => (show = !show)"
		class="fixed bottom-10 right-10 flex h-8 w-8 items-center justify-center rounded-full hover:bg-on-primary hover:text-primary"
	>
		<Cog6ToothIcon class="h-6 w-6" />
	</button>

	<div class="fixed bottom-20 right-10 overflow-hidden rounded-3xl">
		<aside
			v-if="show"
			ref="target"
			class="max-h-[600px] min-w-[320px] overflow-y-auto bg-gray-50 px-6 text-gray-900"
		>
			<div
				class="sticky top-0 z-10 h-6 w-full bg-gradient-to-b from-gray-50/80"
			></div>
			<div class="space-y-10">
				<section class="space-y-6">
					<header class="flex items-center justify-between gap-3">
						<p class="font-semibold tracking-tight">Colori</p>

						<div class="flex items-center">
							<button
								v-for="variant in variants"
								:aria-label="`Cambia variante in ${variant.label}`"
								@click="() => store.setVariant(variant.name)"
								:disabled="store.ui.variant === variant.name"
								class="flex h-7 w-7 items-center justify-center rounded-full border border-transparent text-gray-500 hover:text-gray-900 focus:outline-none focus:ring disabled:border-gray-200 disabled:bg-gray-100 disabled:text-gray-900"
							>
								<component :is="variant.icon" class="h-[18px] w-[18px]" />
							</button>
						</div>
					</header>

					<div class="flex items-center gap-3">
						<div class="flex items-center gap-1.5">
							<button
								v-for="theme in themes"
								@click="() => store.setTheme(theme)"
								@mouseenter="() => previewTheme(theme)"
								@mouseleave="() => store.setTheme(store.ui.theme)"
								:disabled="store.ui.theme === theme"
								class="relative flex items-center rounded-full border-2 focus:outline-none focus:ring"
								:class="{ selected: store.ui.theme === theme }"
								:style="{
									background: `var(--color-${theme}-dark)`,
									borderColor:
										store.ui.variant === 'dark'
											? `var(--color-${theme})`
											: `var(--color-${theme}-dark)`,
								}"
							>
								<div
									class="h-6 w-3 rounded-l-full"
									:style="{
										background:
											store.ui.variant !== 'dark'
												? `var(--color-${theme})`
												: `var(--color-${theme}-dark)`,
									}"
								></div>
								<div
									class="h-6 w-3 rounded-r-full"
									:style="{
										background:
											store.ui.variant === 'light'
												? `var(--color-${theme})`
												: `var(--color-${theme}-dark)`,
									}"
								></div>
							</button>
						</div>
					</div>
				</section>

				<section class="space-y-6">
					<header class="flex items-center justify-between gap-3">
						<p class="font-semibold tracking-tight">Disposizione</p>
					</header>

					<div class="flex items-center gap-3">
						<div
							v-for="layout in ['inline', 'stacked']"
							class="rounded-2xl focus-within:ring"
						>
							<input
								:id="`${layout}-layout`"
								type="radio"
								name="layout"
								:checked="store.time.layout === layout"
								:value="layout"
								v-model="store.time.layout"
								class="peer sr-only"
							/>
							<label
								:for="`${layout}-layout`"
								class="relative flex h-28 w-24 cursor-pointer select-none items-center justify-center rounded-2xl border-2 border-gray-200 bg-gray-100 text-gray-500 focus:outline-none focus:ring peer-checked:border-on-primary peer-checked:bg-primary peer-checked:text-on-primary peer-checked:[&>*]:border-on-primary"
								:class="{ selected: store.time.layout === layout }"
							>
								<div v-if="layout === 'inline'">
									<span
										class="font-serif text-xl font-semibold tracking-wide"
										>{{ store.time.twentyfour ? "21:41" : "9:41" }}</span
									>
								</div>
								<div v-else class="border-2 border-gray-200 p-2">
									<span
										class="font-serif text-xl font-semibold tabular-nums leading-tight tracking-wide"
										>{{ store.time.twentyfour ? "21" : "09" }}<br />41</span
									>
								</div>
							</label>
						</div>
					</div>
				</section>

				<section class="space-y-6">
					<header class="flex items-center justify-between gap-3">
						<p class="font-semibold tracking-tight">Data e ora</p>
					</header>

					<ul
						role="list"
						class="[&>li:not(:first-child)]:pt-1.5 [&>li:not(:last-child)]:border-b [&>li:not(:last-child)]:pb-1.5"
					>
						<li>
							<Switch
								label="24 ore"
								:action="() => (store.time.twentyfour = !store.time.twentyfour)"
								:checked="store.time.twentyfour"
							></Switch>
						</li>
					</ul>
				</section>

				<section class="space-y-6">
					<header class="flex items-center justify-between gap-3">
						<p class="font-semibold tracking-tight">Meteo</p>
					</header>

					<ul
						role="list"
						class="[&>li:not(:first-child)]:pt-1.5 [&>li:not(:last-child)]:border-b [&>li:not(:last-child)]:pb-1.5"
					>
						<li>
							<div class="flex w-full items-center justify-between gap-3">
								<p class="cursor-default select-none truncate font-medium">
									La posizione
								</p>

								<button
									@click="refreshLocation"
									class="group flex max-w-[240px] items-center justify-center gap-1.5 rounded-md bg-gray-100 px-1.5 py-1 text-sm font-medium hover:bg-gray-200"
								>
									<span class="truncate"
										>{{ store.weather.data.city }},
										{{ store.weather.data.country }}</span
									>
									<ArrowPathIcon
										class="h-4 w-4 stroke-2 text-gray-500 group-hover:text-gray-700"
									/>
								</button>
							</div>
						</li>
						<li>
							<Switch
								label="Celsius"
								:action="() => (store.weather.celsius = !store.weather.celsius)"
								:checked="store.weather.celsius"
							></Switch>
						</li>

						<li>
							<Switch
								label="Mostra le condizioni"
								:action="
									() => (store.weather.conditions = !store.weather.conditions)
								"
								:checked="store.weather.conditions"
							></Switch>
						</li>
					</ul>
				</section>

				<section class="space-y-6">
					<button
						@click="store.reset"
						class="rounded-md bg-red-50 px-1.5 py-1 text-center text-sm font-medium text-red-700 hover:bg-red-100"
					>
						Cancella i dati
					</button>
				</section>
			</div>
			<div
				class="sticky bottom-0 z-10 h-6 w-full bg-gradient-to-t from-gray-50/80"
			></div>
		</aside>
	</div>
</template>

<style scoped lang="postcss">
.selected::after {
	--_size: 6px;

	content: "";
	width: var(--_size);
	height: var(--_size);
	background: var(--color-variant-dark);
	border-radius: 9999px;
	display: block;
	position: absolute;
	bottom: calc(var(--_size) * 2 * -1);
	left: calc(50% - var(--_size) / 2);
}
</style>
