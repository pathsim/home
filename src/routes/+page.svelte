<script lang="ts">
	import Footer from '$lib/ui/Footer.svelte';
	import ActionLinks from '$lib/ui/ActionLinks.svelte';
	import feedback from '$lib/ui/feedback.py?raw';
	import PythonCell from '$lib/ui/PythonCell.svelte';
	import { base } from '$app/paths';
	import PackageCard from '$lib/ui/PackageCard.svelte';
	import PortalScreenshot from '$lib/components/common/PortalScreenshot.svelte';
	import { packages, packageOrder, nav, hero, installation, features, external } from '$lib/config/config';
	import InstallCard from '$lib/ui/InstallCard.svelte';
	import { theme } from '$lib/ui/themeStore';
</script>

<svelte:head>
	<title>PathSim — Python Dynamical System Simulation Framework</title>
	<meta name="description" content={hero.metaDescription} />
</svelte:head>

<main>
	<!-- Hero Section -->
	<section class="hero">
		<div class="hero-content">
			<img src="{base}/pathsim_logo.png" alt="PathSim" class="hero-logo" />
			<h1 class="tagline">{hero.tagline}</h1>
			<p class="description">{hero.description}</p>
			<ActionLinks links={[
				{ href: nav.getStarted, icon: 'zap', label: 'Intro' },
				{ href: nav.docs, icon: 'book', label: 'Docs' },
				{ href: nav.editor, icon: 'play', label: 'Editor' },
				{ href: nav.github, icon: 'github', label: 'GitHub' },
				{ href: nav.consulting, icon: 'activity', label: 'Consulting' }
			]} />
		</div>
		<PythonCell
			title="Exponential decay"
			code={feedback.trimEnd()}
			deferEditor
			environment={{ packages: [{ pip: 'pathsim', import: 'pathsim', pre: false }], assetOrigin: external.docs }}
		/>
	</section>

	<div class="separator"></div>

	<!-- About Section -->
	<section class="prose-section">
		<h2 class="section-heading">About</h2>
		<p>
			PathSim is a Python framework for modeling continuous-time, discrete-time,
			and hybrid dynamical systems as block diagrams. It targets engineers and
			researchers who want a readable, scriptable alternative to traditional
			simulation tools without giving up solver depth: more than thirty explicit,
			implicit, and adaptive integrators, zero-crossing events and scheduled
			triggers, hot-swappable blocks, and hierarchical subsystems. The only
			runtime dependencies are numpy, scipy, and matplotlib.
		</p>
		<p>
			Around the core sits a full ecosystem. PathView provides a visual
			block-diagram editor in the browser, FastSim is a Rust engine with the
			same API that also generates standalone C for embedded deployment, and
			dedicated toolboxes cover chemical, battery, fusion, vehicle, flight, and RF
			engineering. PathSim and its domain toolboxes are released under the MIT
			license.
		</p>
	</section>

	<div class="separator"></div>

	<!-- Installation Section -->
	<section class="installation">
		<h2 class="section-heading">Installation</h2>
		<div class="install-grid">
			{#each installation as { name, command }}
				<InstallCard {name} {command} />
			{/each}
		</div>
	</section>

	<div class="separator"></div>

	<!-- Ecosystem Section -->
	<section class="ecosystem">
		<h2 class="section-heading">Ecosystem</h2>
		<div class="tile-grid cols-3">
			{#each packageOrder as pkgId}
				{@const pkg = packages[pkgId]}
				<PackageCard {pkg}>
					<PortalScreenshot id={pkgId} theme={$theme} href={pkg.app || pkg.docs!} />
				</PackageCard>
			{/each}
		</div>
	</section>

	<div class="separator"></div>

	<!-- Features Section -->
	<section class="features">
		<h2 class="section-heading">Features</h2>
		<div class="tile-grid cols-4">
			{#each features as feature}
				<div class="tile elevated">
					<div class="panel-header">{feature.title}</div>
					<div class="panel-body tile-body">{feature.description}</div>
				</div>
			{/each}
		</div>
	</section>

	<Footer
		links={[
			{ href: nav.github, label: 'GitHub' },
			{ href: nav.docs, label: 'Docs' },
			{ href: nav.consulting, label: 'Consulting' },
			{ href: 'mailto:info@pathsim.org', label: 'Contact' }
		]}
		note="&copy; 2026 Milan Rother &middot; MIT License"
	/>
</main>


<style>
	section {
		max-width: var(--content-max-width);
		margin: 0 auto;
		padding: var(--space-xl) var(--space-lg);
	}

	h2 {
		margin-bottom: var(--space-lg);
	}

	/* Hero */
	.hero {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		text-align: center;
		gap: var(--space-3xl);
		align-items: center;
		padding-block: var(--space-2xl);
	}

	@media (max-width: 900px) {
		.hero {
			grid-template-columns: 1fr;
		}
	}

	.hero-logo {
		height: 140px;
		width: auto;
		margin-bottom: var(--space-lg);
	}

	.tagline {
		font-size: var(--font-lg);
		font-weight: 600;
		color: var(--text-muted);
		text-transform: uppercase;
		letter-spacing: 0.5px;
		margin-bottom: var(--space-md);
	}

	.description {
		font-size: var(--font-base);
		color: var(--text-muted);
		margin-bottom: var(--space-xl);
		max-width: 450px;
		margin-inline: auto;
	}

	@media (max-width: 600px) {
		section {
			padding-inline: var(--space-md);
		}

		.hero {
			padding-block: var(--space-xl);
			gap: var(--space-xl);
		}

		.hero-content {
			min-width: 0;
			max-width: 100%;
		}

		.hero-logo {
			height: 100px;
		}

		.description {
			max-width: 100%;
		}
	}

	@media (max-width: 380px) {
		.hero-content :global(.action-card) {
			padding-inline: var(--space-xs);
		}
	}
</style>
