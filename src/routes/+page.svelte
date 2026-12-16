<script lang="ts">
	import ActionLinks from '$lib/ui/ActionLinks.svelte';
	import CodeBlock from '$lib/ui/CodeBlock.svelte';
	import { base } from '$app/paths';
	import Icon from '$lib/ui/Icon.svelte';
	import PortalScreenshot from '$lib/components/common/PortalScreenshot.svelte';
	import { tooltip } from '$lib/ui/Tooltip.svelte';
	import { packages, packageOrder, nav, hero, installation, features, exampleCode } from '$lib/config/config';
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
		<div class="hero-visual">
			<CodeBlock code={exampleCode} />
		</div>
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
				<div class="ecosystem-card tile elevated">
					<div class="card-info panel-header">
						<div class="card-info-row">
							<span>{pkg.shortName}</span>
							<div class="header-actions">
								{#if pkg.app}
									<a href={pkg.app} class="icon-btn" aria-label="{pkg.name} App" use:tooltip={'App'}>
										<Icon name="play" size={14} />
									</a>
								{/if}
								{#if pkg.api}
									<a href={pkg.api} class="icon-btn" aria-label="{pkg.name} API" use:tooltip={'API'}>
										<Icon name="braces" size={14} />
									</a>
								{/if}
								{#if pkg.docs}
									<a href={pkg.docs} class="icon-btn" aria-label="{pkg.name} Docs" use:tooltip={'Docs'}>
										<Icon name="book" size={14} />
									</a>
								{/if}
								{#if pkg.pypi}
									<a href={pkg.pypi} class="icon-btn" aria-label="{pkg.name} PyPI" use:tooltip={'PyPI'}>
										<Icon name="package" size={14} />
									</a>
								{/if}
								{#if pkg.examples}
									<a href={pkg.examples} class="icon-btn" aria-label="{pkg.name} Examples" use:tooltip={'Examples'}>
										<Icon name="code" size={14} />
									</a>
								{/if}
								<a href={pkg.github} class="icon-btn" aria-label="{pkg.name} GitHub" use:tooltip={'GitHub'}>
									<Icon name="github" size={14} />
								</a>
							</div>
						</div>
						<div class="card-description">{pkg.description}</div>
					</div>
					<PortalScreenshot id={pkgId} theme={$theme} href={pkg.app || pkg.docs!} />
				</div>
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

	<div class="separator"></div>

	<!-- Footer -->
	<footer class="footer">
		<div class="footer-links">
			<a href={nav.github}>GitHub</a>
			<span class="footer-dot">&middot;</span>
			<a href={nav.docs}>Docs</a>
			<span class="footer-dot">&middot;</span>
			<a href={nav.consulting}>Consulting</a>
			<span class="footer-dot">&middot;</span>
			<a href="mailto:info@pathsim.org">Contact</a>
		</div>
		<p class="footer-copy">&copy; 2026 Milan Rother &middot; MIT License</p>
	</footer>

</main>


<style>
	main {
		max-width: var(--content-max-width);
		margin: 0 auto;
		padding: 0 var(--space-lg);
	}

	section {
		padding: var(--space-xl) 0;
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
		padding: var(--space-2xl) 0;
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



	.hero-visual {
		min-width: 0;
		text-align: left;
		box-shadow: var(--shadow-sm);
	}

	.ecosystem-card {
		position: relative;
	}

	.card-info {
		display: block;
		position: absolute;
		inset: 0 0 auto;
		z-index: 1;
	}

	.card-info-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.card-description {
		font-size: var(--font-sm);
		font-weight: 400;
		color: var(--text-muted);
		text-transform: none;
		letter-spacing: normal;
		max-height: 0;
		overflow: hidden;
		opacity: 0;
		transition: max-height 0.15s ease, opacity 0.15s ease, margin 0.15s ease;
	}

	.ecosystem-card:is(:hover, :focus-within) .card-description {
		max-height: 100px;
		opacity: 1;
		margin-top: 4px;
	}


	.ecosystem-card :global(.portal-screenshot) {
		padding-top: var(--header-height);
	}

	@media (max-width: 600px) {
		main {
			padding: 0 var(--space-md);
		}

		.hero {
			padding: var(--space-xl) 0;
			gap: var(--space-xl);
		}

		.hero-content,
		.hero-visual {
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

	/* Footer */
	.footer {
		padding: var(--space-xl) 0;
		text-align: center;
	}

	.footer-links {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: var(--space-sm);
		margin-bottom: var(--space-md);
	}

	.footer-links a {
		color: var(--text-muted);
		text-decoration: none;
		font-size: var(--font-sm);
		transition: color var(--transition-fast);
	}

	.footer-links a:hover {
		color: var(--accent);
	}

	.footer-dot {
		color: var(--text-disabled);
		font-size: var(--font-sm);
	}

	.footer-copy {
		color: var(--text-disabled);
		font-size: var(--font-sm);
	}
</style>
