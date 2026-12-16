# PathSim Home

[PathSim.org](https://pathsim.org) introduces the simulation framework and links to the editor, documentation and domain toolboxes.

Run `npm ci` and `npm run dev` to develop locally. Run `npm run check` to check the Svelte components and `npm run build` to generate the static site.

The page, preview script and text index use `src/lib/config/config.ts`. The build uses the checked-in previews. The deployment workflow refreshes them before building. Run `npm run screenshots -- batt` to refresh a single package with Chrome.

The site vendors the `site` profile from [pathsim/ui](https://github.com/pathsim/ui) in `src/lib/ui`. Edit the shared components upstream and use its vendor command to update the pinned copy.
