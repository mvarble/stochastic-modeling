declare module '$cms' {
	export const cms: any;
}
declare module '$cms/loaders' {
	const loaders: Record<string, () => Promise<{ default: any }>>;
	export default loaders;
}
