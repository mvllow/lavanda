<script setup lang="ts">
import { ref } from "vue";
import {
	ComputerDesktopIcon,
	MoonIcon,
	SunIcon,
} from "@heroicons/vue/24/outline";

const themes = ["lavender", "rose", "lemon", "ocean", "sage", "boheme"];
const currentTheme = ref(localStorage.getItem("theme") ?? "lavender");

const variants = [
	{ name: "light", label: "chiaro", icon: SunIcon },
	{ name: "dark", label: "scuro", icon: MoonIcon },
	{ name: "system", label: "sistema", icon: ComputerDesktopIcon },
];
const currentVariant = ref(localStorage.getItem("variant") ?? "system");

function previewTheme(name: string) {
	document.documentElement.setAttribute("data-theme", name);
}

function setTheme(name: string) {
	currentTheme.value = name;
	localStorage.setItem("theme", name);
	document.documentElement.setAttribute("data-theme", name);
}

function setVariant(name: string) {
	currentVariant.value = name;
	localStorage.setItem("variant", name);
	document.documentElement.setAttribute("data-variant", name);
}
</script>

<template>
	<main class="relative flex min-h-screen items-center justify-center p-10">
		<p>Lavanda</p>

		<aside
			class="fixed bottom-10 right-10 min-w-[280px] space-y-10 rounded-3xl bg-gray-50 p-6 text-gray-900"
		>
			<section class="space-y-6">
				<div class="flex items-center justify-between gap-3">
					<p class="font-semibold tracking-tight">Colori</p>

					<div class="flex items-center overflow-hidden rounded-full">
						<button
							v-for="variant in variants"
							:aria-label="`Cambia variante in ${variant.label}`"
							@click="() => setVariant(variant.name)"
							:disabled="currentVariant === variant.name"
							class="flex h-7 w-7 items-center justify-center rounded-full border border-transparent text-gray-500 hover:text-gray-900 focus:outline-none focus:ring focus:ring-inset disabled:border-gray-200 disabled:bg-gray-100 disabled:text-gray-900"
						>
							<component :is="variant.icon" class="h-[18px] w-[18px]" />
						</button>
					</div>
				</div>

				<div class="flex items-center gap-1.5">
					<div v-for="theme in themes" class="relative">
						<button
							@click="() => setTheme(theme)"
							@mouseenter="() => previewTheme(theme)"
							@mouseleave="() => setTheme(currentTheme)"
							:disabled="currentTheme === theme"
							class="flex items-center rounded-full border-2"
							:style="{
								background: `var(--color-${theme}-dark)`,
								borderColor:
									currentVariant === 'dark'
										? `var(--color-${theme})`
										: `var(--color-${theme}-dark)`,
							}"
						>
							<div
								class="h-6 w-3 rounded-l-full"
								:style="{
									background:
										currentVariant !== 'dark'
											? `var(--color-${theme})`
											: `var(--color-${theme}-dark)`,
								}"
							></div>
							<div
								class="h-6 w-3 rounded-r-full"
								:style="{
									background:
										currentVariant === 'light'
											? `var(--color-${theme})`
											: `var(--color-${theme}-dark)`,
								}"
							></div>
						</button>
						<div
							v-if="currentTheme === theme"
							class="absolute -bottom-3 left-[calc(50%-4px)] h-1.5 w-1.5 rounded-full"
							:style="{ background: `var(--color-${theme}-dark)` }"
						></div>
					</div>
				</div>
			</section>
		</aside>
	</main>
</template>
