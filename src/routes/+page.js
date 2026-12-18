import { error } from '@sveltejs/kit';
import loaders from '$cms/loaders';

export const load = async ({ data }) => {
	const loader = loaders[data.filename];
	if (!loader) error(404, 'The book has no front page.');
	return { ...data, Content: (await loader()).default };
};
