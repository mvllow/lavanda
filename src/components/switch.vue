<script setup lang="ts">
const props = defineProps<{
	label: string;
	action: () => void;
	checked: boolean;
}>();

const id = props.label.toLowerCase().replace(" ", "-");
</script>

<template>
	<div class="flex w-full items-center justify-between gap-3">
		<p :id="id" class="cursor-default select-none font-medium">{{ label }}</p>

		<button
			@click="action"
			:aria-labelledby="id"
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
					:class="checked ? 'fill-variant' : 'fill-gray-200'"
				/>
				<circle
					:cx="checked ? 16 : 8"
					cy="12"
					r="5"
					class="fill-gray-50 transition-[cx]"
				/>
			</svg>
		</button>
	</div>
</template>
