<script lang="ts">
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { nav } from '$lib/config/config';
	import CodeBlock from '$lib/ui/CodeBlock.svelte';
	import Icon from '$lib/ui/Icon.svelte';
	import feedback from '$lib/ui/feedback.py?raw';
	import response from './feedback.json';

	const model = $derived(new URL(`${base}/examples/exponential-decay.pvm`, page.url));
	const editor = $derived(`${nav.editor}/editor?model=${encodeURIComponent(model.href)}`);
	const points = response.samples.map((value, i) => `${i},${(1 - value).toFixed(6)}`).join(' ');
	const last = response.samples.at(-1)!;
	const duration = response.ticks.at(-1)!;
</script>

<div class="example">
	<CodeBlock code={feedback.trimEnd()} title="Exponential decay">
		{#snippet headerActions()}
			<a href={editor} class="pill small" aria-label="Open in PathView">
				<Icon name="play" />
				<span><span class="verb">Open in&nbsp;</span>PathView</span>
			</a>
		{/snippet}
	</CodeBlock>
	<figure aria-label="The simulation output decays exponentially from 1 to {last} in {duration} seconds.">
		<div class="scale" aria-hidden="true"><span>1</span><span>0.5</span><span>0</span></div>
		<svg viewBox="0 0 {response.samples.length - 1} 1" preserveAspectRatio="none" aria-hidden="true">
			<polyline {points} fill="none" vector-effect="non-scaling-stroke" />
		</svg>
		<div class="ticks" aria-hidden="true">
			{#each response.ticks as t}<span>{t} s</span>{/each}
		</div>
	</figure>
</div>

<style>
	.example {
		min-width: 0;
		text-align: left;
		border-radius: var(--radius-md);
		border: 1px solid var(--border);
		box-shadow: var(--shadow-sm);
		overflow: hidden;
	}

	.example :global(.code-panel) {
		border: none;
		border-radius: 0;
	}

	.pill {
		text-transform: none;
		letter-spacing: normal;
		white-space: nowrap;
	}

	@media (max-width: 380px) {
		.verb { display: none; }
	}

	figure {
		margin: 0;
		display: grid;
		grid-template-columns: auto 1fr;
		column-gap: var(--space-sm);
		row-gap: var(--space-xs);
		border-top: 1px solid var(--border);
		padding: var(--space-lg) var(--space-lg) var(--space-sm) var(--space-sm);
		font: var(--font-sm) var(--font-mono);
		color: var(--text-muted);
	}

	.scale, .ticks {
		display: flex;
		justify-content: space-between;
	}

	.scale {
		flex-direction: column;
		text-align: right;
		line-height: 0;
	}

	.ticks { grid-column: 2; }
	.ticks span { width: 0; white-space: nowrap; }
	.ticks span:not(:first-child) { display: flex; justify-content: center; }
	.ticks span:last-child { justify-content: end; }

	figure svg {
		width: 100%;
		height: calc(var(--space-3xl) * 2);
		overflow: visible;
		background: linear-gradient(var(--border) 1px, transparent 1px) 0 0 / 100% 50%;
		border-bottom: 1px solid var(--border);
	}

	polyline {
		stroke: var(--link);
		stroke-width: 2;
	}
</style>
