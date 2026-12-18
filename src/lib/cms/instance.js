// The one content store the Svelte preprocessors and the Vite plugin share.
// `svelte.config.js` and `vite.config.js` are loaded as separate modules, so
// the store is kept on a global keyed by the project root.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCms } from '@mvarble/mesearch-cms';

import site from '../../../site.config.js';
import { bookPreset } from './preset.js';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

export function getCms() {
	const key = Symbol.for(`stochastic-modeling:cms:${root}`);
	globalThis[key] ??= createCms({
		root,
		preset: bookPreset({ contentDir: 'content', base: site.base }),
		macros: site.katexMacros,
		virtualId: '$cms',
		label: 'book',
		reload: 'data',
	});
	return globalThis[key];
}
