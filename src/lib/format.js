import { base } from '$app/paths';

export { plain } from '@mvarble/mesearch-ui';

// A site path under the configured base, always with a trailing slash.
export const href = (pathname) => `${base}/${pathname ? pathname + '/' : ''}`;
