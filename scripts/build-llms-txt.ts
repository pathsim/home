import { writeFileSync } from 'node:fs';
import { features, hero, installation, nav, packages, packageOrder } from '../src/lib/config/config';

const lines = [
	'# PathSim', '',
	'> ' + hero.metaDescription, '',
	'## Overview', '',
	hero.description, '',
	...installation.map(({ command }) => '- `' + command + '`'), '',
	'## Features', '',
	...features.map(({ title, description }) => '- **' + title + '** - ' + description), '',
	'## Ecosystem', ''
];

for (const id of packageOrder) {
	const pkg = packages[id];
	const links = Object.entries({ Docs: pkg.docs, PyPI: pkg.pypi, App: pkg.app })
		.filter(([, href]) => href)
		.map(([label, href]) => `[${label}](${href})`);
	lines.push(`- [${pkg.name}](${pkg.github}) - ${pkg.description} ${links.join(' ')}`);
}

lines.push('', '## Links', '',
	'- [Homepage](https://pathsim.org)',
	`- [Documentation](${nav.docs})`,
	`- [PathView Editor](${nav.editor})`,
	`- [GitHub Organization](${nav.github})`,
	'- [JOSS Paper](https://doi.org/10.21105/joss.07484)',
	`- [Sponsor](${nav.sponsor})`, ''
);
writeFileSync(new URL('../static/llms.txt', import.meta.url), lines.join('\n'));
