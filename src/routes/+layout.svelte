<script lang="ts">
	import '../app.css';
	import Tooltip from '$lib/ui/Tooltip.svelte';
	import Header from '$lib/ui/Header.svelte';
	import { nav } from '$lib/config/config';

	let { children } = $props();

	const links = [
		{ href: nav.docs, icon: 'book', label: 'Docs' },
		{ href: nav.editor, icon: 'play', label: 'Editor' },
		{ href: nav.github, icon: 'github', label: 'GitHub' }
	];
</script>

<a href="#main-content" class="skip-link">Skip to main content</a>
<Tooltip />

<div class="app">
	<Header brand={{ href: '/', icon: 'home', label: 'Home' }} {links} />
	<div id="main-content" tabindex="-1">
		{@render children()}
	</div>
</div>

<style>
	.app {
		height: 100vh;
		height: 100dvh;
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}

	#main-content {
		flex: 1;
		overflow-y: auto;
		overflow-x: hidden;
	}
</style>
