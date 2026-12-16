/**
 * PathSim Homepage Configuration
 * Unified configuration for links, packages, and content
 */

// ============================================
// EXTERNAL URLS
// ============================================

export const external = {
	docs: 'https://docs.pathsim.org',
	view: 'https://view.pathsim.org',
	github: 'https://github.com/pathsim',
	pypi: 'https://pypi.org/project',
	sponsor: 'https://github.com/sponsors/milanofthe',
	consulting: 'https://milanrother.com/#services'
};

// ============================================
// PACKAGES
// ============================================

export interface PackageConfig {
	name: string;
	shortName: string;
	description: string;
	docs?: string;
	api?: string;
	examples?: string;
	pypi?: string;
	github: string;
	app?: string;
	// Override the URL the screenshot is captured from. Defaults to `app` (then
	// `docs`). Use when the tile should link somewhere other than what it shows —
	// e.g. fastsim links to the /app editor but shows its marketing landing page.
	screenshotUrl?: string;
}

export const packages: Record<string, PackageConfig> = {
	pathsim: {
		name: 'PathSim',
		shortName: 'pathsim',
		description: 'Build and simulate continuous-time, discrete-time, and hybrid dynamical systems using block diagrams.',
		docs: `${external.docs}/pathsim`,
		api: `${external.docs}/pathsim/api`,
		examples: `${external.docs}/pathsim/examples`,
		pypi: `${external.pypi}/pathsim`,
		github: `${external.github}/pathsim`
	},
	chem: {
		name: 'PathSim-Chem',
		shortName: 'chem',
		description: 'Thermodynamic property correlations, activity coefficients, equations of state, and tritium processing.',
		docs: `${external.docs}/chem`,
		api: `${external.docs}/chem/api`,
		examples: `${external.docs}/chem/examples`,
		pypi: `${external.pypi}/pathsim-chem`,
		github: `${external.github}/pathsim-chem`
	},
	batt: {
		name: 'PathSim-Batt',
		shortName: 'batt',
		description: 'Battery cell blocks with PyBaMM integration for coupled electrothermal simulation.',
		docs: `${external.docs}/batt`,
		api: `${external.docs}/batt/api`,
		pypi: `${external.pypi}/pathsim-batt`,
		github: `${external.github}/pathsim-batt`
	},
	vehicle: {
		name: 'PathSim-Vehicle',
		shortName: 'vehicle',
		description: 'Tire models, suspension systems, and powertrain components for vehicle dynamics simulation.',
		docs: `${external.docs}/vehicle`,
		api: `${external.docs}/vehicle/api`,
		pypi: `${external.pypi}/pathsim-vehicle`,
		github: `${external.github}/pathsim-vehicle`
	},
	flight: {
		name: 'PathSim-Flight',
		shortName: 'flight',
		description: 'Six degrees of freedom equations of motion, aerodynamics, and propulsion for flight simulation.',
		docs: `${external.docs}/flight`,
		api: `${external.docs}/flight/api`,
		pypi: `${external.pypi}/pathsim-flight`,
		github: `${external.github}/pathsim-flight`
	},
	rf: {
		name: 'PathSim-RF',
		shortName: 'rf',
		description: 'S-parameter networks, transmission lines, amplifiers, and mixers for RF and microwave simulation.',
		docs: `${external.docs}/rf`,
		api: `${external.docs}/rf/api`,
		examples: `${external.docs}/rf/examples`,
		pypi: `${external.pypi}/pathsim-rf`,
		github: `${external.github}/pathsim-rf`
	},
	fmi: {
		name: 'PathSim-FMI',
		shortName: 'fmi',
		description: 'Wrap Co-Simulation and Model-Exchange FMUs (FMI 2.0 / 3.0) as PathSim blocks, driven by FMPy.',
		docs: `${external.docs}/fmi`,
		api: `${external.docs}/fmi/api`,
		pypi: `${external.pypi}/pathsim-fmi`,
		github: `${external.github}/pathsim-fmi`
	},
	fusion: {
		name: 'PathSim-Fusion',
		shortName: 'fusion',
		description: 'Dynamic models of the fuel cycle and balance of plant for fusion power plants.',
		app: 'https://fusion.pathsim.org/',
		screenshotUrl: `${external.docs}/fusion`,
		docs: `${external.docs}/fusion`,
		api: `${external.docs}/fusion/api`,
		examples: `${external.docs}/fusion/examples`,
		pypi: `${external.pypi}/pathsim-fusion`,
		github: `${external.github}/pathsim-fusion`
	},
	fastsim: {
		name: 'FastSim',
		shortName: 'fastsim',
		description: 'Fast Rust reimplementation of PathSim with an identical Python API and standalone C code generation for embedded deployment.',
		app: 'https://fast.pathsim.org/editor/',
		screenshotUrl: 'https://fast.pathsim.org',
		docs: `${external.docs}/fastsim`,
		github: `${external.github}/fastsim`
	},
	pathview: {
		name: 'PathView',
		shortName: 'pathview',
		description: 'Visual block diagram editor for building and simulating PathSim models in the browser.',
		app: external.view,
		github: `${external.github}/pathview`
	}
};

// Package display order for ecosystem section
export const packageOrder = ['pathview', 'fastsim', 'pathsim', 'chem', 'batt', 'vehicle', 'flight', 'rf', 'fmi', 'fusion'] as const;

// ============================================
// NAVIGATION
// ============================================

export const nav = {
	getStarted: `${external.docs}/pathsim`,
	docs: external.docs,
	editor: external.view,
	github: external.github,
	sponsor: external.sponsor,
	consulting: external.consulting
};

// ============================================
// HERO CONTENT
// ============================================

export const hero = {
	tagline: 'Python-native system modeling',
	description:
		'Build, simulate, and analyze continuous-time, discrete-time, and hybrid systems using intuitive block diagrams. From simple ODEs to complex multi-domain simulations.',
	metaDescription:
		'PathSim is a Python framework for simulating dynamical systems using block diagrams. Build, simulate, and analyze continuous-time, discrete-time, and hybrid systems.'
};

// ============================================
// INSTALLATION
// ============================================

export interface InstallCommand {
	name: string;
	command: string;
}

export const installation: InstallCommand[] = [
	{ name: 'pip', command: 'pip install pathsim' },
	{ name: 'conda', command: 'conda install -c conda-forge pathsim' }
];

// ============================================
// FEATURES
// ============================================

export interface Feature {
	title: string;
	description: string;
}

export const features: Feature[] = [
	{
		title: 'Hot-Swappable',
		description: 'Switch blocks and solvers during active simulation at runtime.'
	},
	{
		title: 'MIMO Capable',
		description: 'Multiple input, multiple output ports built into all blocks.'
	},
	{
		title: '30+ Solvers',
		description: 'Implicit, explicit, and adaptive integrators for stiff and non-stiff systems.'
	},
	{
		title: 'Hierarchical',
		description: 'Nested subsystems for modular, reusable component design.'
	},
	{
		title: 'Event Handling',
		description: 'Zero-crossing detection and scheduled events for hybrid systems.'
	},
	{
		title: 'Extensible',
		description: 'Create custom blocks by subclassing the base Block class.'
	},
	{
		title: 'Browser Editor',
		description: 'Design and simulate visually with PathView using Pyodide.'
	},
	{
		title: 'Domain Toolboxes',
		description: 'Toolboxes cover batteries, chemistry, flight, fusion, RF, vehicles and FMI.'
	}
];

// ============================================
// EXAMPLE CODE
// ============================================

export const exampleCode = `from pathsim import Simulation, Connection
from pathsim.blocks import Integrator, Amplifier, Scope

# blocks
integ = Integrator(1.0)
amp = Amplifier(-0.5)
scope = Scope()

# connections (feedback loop)
connections = [
    Connection(integ, amp, scope),
    Connection(amp, integ)
]

# simulate
sim = Simulation([integ, amp, scope], connections)
sim.run(10.0)
scope.plot()`;
