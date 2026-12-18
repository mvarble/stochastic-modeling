import adapter from '@sveltejs/adapter-static';
import { markdownPreprocessors } from '@mvarble/mesearch-markdown';

import { getCms } from './src/lib/cms/instance.js';
import { rehypeDemoteHeadings, remarkSectionNumbers } from './src/lib/cms/remark.js';
import site from './site.config.js';

const cms = getCms();

export default {
	extensions: ['.svelte', '.svx', '.md'],
	preprocess: markdownPreprocessors({
		remarkPlugins: [cms.remark, remarkSectionNumbers(getCms)],
		rehypePlugins: [rehypeDemoteHeadings],
		katex: { macros: cms.macrosFor, label: 'book' },
		mathBox: { liftTags: true },
	}),
	kit: {
		adapter: adapter({ pages: 'build', assets: 'build', strict: true }),
		paths: { base: site.base },
		alias: { $content: 'content', $site: 'site.config.js' },
		prerender: {
			entries: ['*'],
			handleHttpError: 'warn',
			handleMissingId: 'warn',
		},
	},
};
