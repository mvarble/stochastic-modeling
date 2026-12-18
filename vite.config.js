import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

import { getCms } from './src/lib/cms/instance.js';

const cms = getCms();

export default defineConfig({
	plugins: [...cms.vite(), sveltekit()],
	optimizeDeps: {
		exclude: ['@mvarble/mesearch-cms', '@mvarble/mesearch-markdown', '@mvarble/mesearch-ui', 'svelte'],
	},
	ssr: { noExternal: ['@mvarble/mesearch-ui'] },
	build: { chunkSizeWarningLimit: 2000 },
});
