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

export interface ScreenshotConfig {
	dark: string;
	light: string;
	darkMobile?: string;
	lightMobile?: string;
}

export interface PackageConfig {
	name: string;
	shortName: string;
	description: string;
	logo: string;
	screenshot?: ScreenshotConfig;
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
		logo: 'pathsim_logo.png',
		screenshot: {
			dark: 'screenshots/pathsim-dark.png',
			light: 'screenshots/pathsim-light.png',
			darkMobile: 'screenshots/pathsim-dark-mobile.png',
			lightMobile: 'screenshots/pathsim-light-mobile.png'
		},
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
		logo: 'pathsim_chem_logo.png',
		screenshot: {
			dark: 'screenshots/chem-dark.png',
			light: 'screenshots/chem-light.png',
			darkMobile: 'screenshots/chem-dark-mobile.png',
			lightMobile: 'screenshots/chem-light-mobile.png'
		},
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
		logo: 'pathsim_batt_logo.png',
		screenshot: {
			dark: 'screenshots/batt-dark.png',
			light: 'screenshots/batt-light.png',
			darkMobile: 'screenshots/batt-dark-mobile.png',
			lightMobile: 'screenshots/batt-light-mobile.png'
		},
		docs: `${external.docs}/batt`,
		api: `${external.docs}/batt/api`,
		pypi: `${external.pypi}/pathsim-batt`,
		github: `${external.github}/pathsim-batt`
	},
	vehicle: {
		name: 'PathSim-Vehicle',
		shortName: 'vehicle',
		description: 'Tire models, suspension systems, and powertrain components for vehicle dynamics simulation.',
		logo: 'pathsim_vehicle_logo.png',
		screenshot: {
			dark: 'screenshots/vehicle-dark.png',
			light: 'screenshots/vehicle-light.png',
			darkMobile: 'screenshots/vehicle-dark-mobile.png',
			lightMobile: 'screenshots/vehicle-light-mobile.png'
		},
		docs: `${external.docs}/vehicle`,
		api: `${external.docs}/vehicle/api`,
		pypi: `${external.pypi}/pathsim-vehicle`,
		github: `${external.github}/pathsim-vehicle`
	},
	flight: {
		name: 'PathSim-Flight',
		shortName: 'flight',
		description: 'Six degrees of freedom equations of motion, aerodynamics, and propulsion for flight simulation.',
		logo: 'pathsim_flight_logo.png',
		screenshot: {
			dark: 'screenshots/flight-dark.png',
			light: 'screenshots/flight-light.png',
			darkMobile: 'screenshots/flight-dark-mobile.png',
			lightMobile: 'screenshots/flight-light-mobile.png'
		},
		docs: `${external.docs}/flight`,
		api: `${external.docs}/flight/api`,
		pypi: `${external.pypi}/pathsim-flight`,
		github: `${external.github}/pathsim-flight`
	},
	rf: {
		name: 'PathSim-RF',
		shortName: 'rf',
		description: 'S-parameter networks, transmission lines, amplifiers, and mixers for RF and microwave simulation.',
		logo: 'pathsim_rf_logo.png',
		screenshot: {
			dark: 'screenshots/rf-dark.png',
			light: 'screenshots/rf-light.png',
			darkMobile: 'screenshots/rf-dark-mobile.png',
			lightMobile: 'screenshots/rf-light-mobile.png'
		},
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
		logo: 'pathsim_fmi_logo.png',
		screenshot: {
			dark: 'screenshots/fmi-dark.png',
			light: 'screenshots/fmi-light.png',
			darkMobile: 'screenshots/fmi-dark-mobile.png',
			lightMobile: 'screenshots/fmi-light-mobile.png'
		},
		docs: `${external.docs}/fmi`,
		api: `${external.docs}/fmi/api`,
		pypi: `${external.pypi}/pathsim-fmi`,
		github: `${external.github}/pathsim-fmi`
	},
	fastsim: {
		name: 'FastSim',
		shortName: 'fastsim',
		description: 'Fast Rust reimplementation of PathSim with an identical Python API and standalone C code generation for embedded deployment.',
		logo: 'fastsim_logo.png',
		screenshot: {
			dark: 'screenshots/fastsim-dark.png',
			light: 'screenshots/fastsim-light.png',
			darkMobile: 'screenshots/fastsim-dark-mobile.png',
			lightMobile: 'screenshots/fastsim-light-mobile.png'
		},
		app: 'https://fast.pathsim.org/editor/',
		screenshotUrl: 'https://fast.pathsim.org',
		docs: `${external.docs}/fastsim`,
		github: `${external.github}/fastsim`
	},
	pathview: {
		name: 'PathView',
		shortName: 'pathview',
		description: 'Visual block diagram editor for building and simulating PathSim models in the browser.',
		logo: 'pathview_logo.png',
		screenshot: {
			dark: 'screenshots/pathview-dark.png',
			light: 'screenshots/pathview-light.png',
			darkMobile: 'screenshots/pathview-dark-mobile.png',
			lightMobile: 'screenshots/pathview-light-mobile.png'
		},
		app: external.view,
		github: `${external.github}/pathview`
	}
};

// Package display order for ecosystem section
export const packageOrder = ['pathview', 'fastsim', 'pathsim', 'chem', 'batt', 'vehicle', 'flight', 'rf', 'fmi'] as const;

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
	tagline: 'Python native System modeling',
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
		description: 'Specialized blocks for chemical, vehicle, flight, and RF engineering.'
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
