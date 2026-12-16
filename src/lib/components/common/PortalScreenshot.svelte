<script lang="ts">
	import { onMount } from 'svelte';
	import { base } from '$app/paths';

	interface Props {
		id: string;
		theme: 'dark' | 'light';
		href: string;
	}

	let { id, theme, href }: Props = $props();

	// SSR uses dark previews. Update image URLs after hydration, when Svelte
	// can change the src and srcset attributes without discarding server HTML.
	let mounted = $state(false);
	onMount(() => { mounted = true; });
	const preview = $derived(base + '/screenshots/' + id + '-' + (mounted ? theme : 'dark'));
</script>

<a class="portal-screenshot" href="{href}{href.includes('?') ? '&' : '?'}theme={theme}" aria-label="Open {id}">
	<picture>
		<source media="(max-width: 600px)" srcset="{preview}-mobile.png" />
		<img
			src="{preview}.png"
			alt="{id} preview"
			loading="lazy"
			class="portal-screenshot-img"
		/>
	</picture>
</a>

<style>
	.portal-screenshot {
		display: block;
		width: 100%;
		padding: 0;
		border: none;
		border-radius: 0;
		background: var(--surface);
		cursor: pointer;
		overflow: hidden;
	}

	.portal-screenshot-img {
		width: 100%;
		height: auto;
		display: block;
		object-fit: cover;
		object-position: top;
		aspect-ratio: 16 / 10;
	}

</style>
