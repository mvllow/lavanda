<script setup lang="ts">
import {
	ComputerDesktopIcon,
	MoonIcon,
	SunIcon,
} from "@heroicons/vue/24/outline";
import { useOptions } from "../store";

const options = useOptions();

const themes = ["lavender", "rose", "lemon", "ocean", "sage", "boheme"];
const variants = [
	{ name: "light", label: "chiaro", icon: SunIcon },
	{ name: "dark", label: "scuro", icon: MoonIcon },
	{ name: "system", label: "sistema", icon: ComputerDesktopIcon },
];

function previewTheme(name: string) {
	document.documentElement.setAttribute("data-theme", name);
}
</script>

<template>
	<aside
		class="fixed bottom-10 right-10 min-w-[280px] space-y-10 rounded-3xl bg-gray-50 p-6 text-gray-900"
	>
		<section class="space-y-6">
			<header class="flex items-center justify-between gap-3">
				<p class="font-semibold tracking-tight">Colori</p>

				<div class="flex items-center">
					<button
						v-for="variant in variants"
						:aria-label="`Cambia variante in ${variant.label}`"
						@click="() => options.setVariant(variant.name)"
						:disabled="options.ui.variant === variant.name"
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
						@click="() => options.setTheme(theme)"
						@mouseenter="() => previewTheme(theme)"
						@mouseleave="() => options.setTheme(options.ui.theme)"
						:disabled="options.ui.theme === theme"
						class="relative flex items-center rounded-full border-2 focus:outline-none focus:ring"
						:class="{ selected: options.ui.theme === theme }"
						:style="{
							background: `var(--color-${theme}-dark)`,
							borderColor:
								options.ui.variant === 'dark'
									? `var(--color-${theme})`
									: `var(--color-${theme}-dark)`,
						}"
					>
						<div
							class="h-6 w-3 rounded-l-full"
							:style="{
								background:
									options.ui.variant !== 'dark'
										? `var(--color-${theme})`
										: `var(--color-${theme}-dark)`,
							}"
						></div>
						<div
							class="h-6 w-3 rounded-r-full"
							:style="{
								background:
									options.ui.variant === 'light'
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
						:checked="options.time.layout === layout"
						:value="layout"
						v-model="options.time.layout"
						class="peer sr-only"
					/>
					<label
						:for="`${layout}-layout`"
						class="relative flex h-28 w-24 cursor-pointer select-none items-center justify-center rounded-2xl border-2 border-gray-200 bg-gray-100 text-gray-500 focus:outline-none focus:ring peer-checked:border-on-primary peer-checked:bg-primary peer-checked:text-on-primary peer-checked:[&>*]:border-on-primary"
						:class="{ selected: options.time.layout === layout }"
					>
						<div v-if="layout === 'inline'">
							<span class="font-serif text-xl font-semibold tracking-wide">{{
								options.time.twentyfour ? "21:41" : "9:41"
							}}</span>
						</div>
						<div v-else class="border-2 border-gray-200 p-2">
							<span
								class="font-serif text-xl font-semibold tabular-nums leading-tight tracking-wide"
								>{{ options.time.twentyfour ? "21" : "09" }}<br />41</span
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

			<div class="flex items-center gap-3">
				<div class="flex w-full items-center justify-between gap-3">
					<p
						id="twentyfour-time"
						class="cursor-default select-none font-medium"
					>
						24 ore
					</p>

					<button
						@click="() => (options.time.twentyfour = !options.time.twentyfour)"
						aria-labelledby="twentyfour-time"
						class="flex items-center justify-center rounded-full focus:outline-none focus:ring"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							width="28"
							height="28"
							fill="none"
							stroke="currentColor"
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="1.5"
							class="text-variant-dark"
						>
							<rect
								height="14"
								rx="7"
								ry="7"
								width="22"
								x="1"
								y="5"
								:class="
									options.time.twentyfour ? 'fill-variant' : 'fill-gray-200'
								"
							/>
							<circle
								:cx="options.time.twentyfour ? 16 : 8"
								cy="12"
								r="5"
								class="fill-gray-50 transition-[cx]"
							/>
						</svg>
					</button>
				</div>
			</div>
		</section>
	</aside>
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
