// Puts each section's number in front of its heading: `# Schur complements`
// in chapter 2, its third section, reads "2.3 Schur complements". Runs after
// the content layer's own remark plugin, which gives headings their ids.
export function remarkSectionNumbers(getCms) {
	return () => (tree, vfile) => {
		const cms = getCms();
		const store = cms.store;
		const filename = vfile.filename;
		if (!filename) return;
		const id = filename.startsWith(cms.root) ? filename.slice(cms.root.length + 1) : filename;
		const doc = store.docs.get(id);
		if (!doc || doc.doctype != 'chapter') return;
		const chapter = /chapters\/([^/]+)\/index\.(md|svx)$/.exec(id)?.[1];
		for (const node of tree.children ?? []) {
			if (node.type != 'heading' || node.depth != 1) continue;
			const slug = node.data?.hProperties?.id;
			if (!slug) continue;
			const anchor = store.anchor('section', doc.scope, `${chapter}/${slug}`);
			if (!anchor) continue;
			node.children.unshift({
				type: 'html',
				value: `<span class="secnum">${anchor.label}</span>`,
			});
		}
	};
}

// A chapter's `#` is a section of the page, whose only `<h1>` is the chapter
// title in its header, so every heading is rendered one level down.
export const rehypeDemoteHeadings = () => (tree) => {
	const stack = [tree];
	while (stack.length) {
		for (const child of stack.pop().children ?? []) {
			if (child.type != 'element') continue;
			const level = /^h([1-6])$/.exec(child.tagName)?.[1];
			if (level) child.tagName = `h${Math.min(6, Number(level) + 1)}`;
			stack.push(child);
		}
	}
};
