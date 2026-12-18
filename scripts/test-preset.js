// Builds the fixture book in `test/fixture/` with the book preset and checks
// the numbering: chapters, sections `c.s`, and items `c.s.k` that restart at
// each section, with book-wide references.
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildStore } from '@mvarble/mesearch-cms';

import { bookPreset } from '../src/lib/cms/preset.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../test/fixture');
const store = buildStore({ root, preset: bookPreset() });
const scope = 'content/book.md';
const label = (kind, slug) => store.anchor(kind, scope, slug)?.label;

assert.deepEqual(store.diagnostics, [], 'no diagnostics');
assert.equal(label('section', 'first-section'), '1.1');
assert.equal(label('section', 'second-section'), '1.2');
assert.equal(label('section', 'only-section'), '2.1');
assert.equal(label('equation', 'first'), '1.1.1');
assert.equal(label('statement', 'thm'), '1.1.2');
assert.equal(label('equation', 'second'), '1.1.3', 'a subsection does not restart the count');
assert.equal(label('equation', 'third'), '1.2.1', 'a section restarts the count');
assert.equal(label('equation', 'fourth'), '2.1.1');

const ref = (doc, resolver, written) => store.ref(doc, resolver, written)?.target;
const alpha = 'content/chapters/alpha/index.svx';
assert.equal(ref(alpha, 'section', 'second-section').label, '1.2');
assert.equal(ref(alpha, 'chapter', 'beta').full, 'Chapter 2');
assert.equal(ref(alpha, 'equation', 'fourth').label, '2.1.1');
console.log('book preset: numbering and references as expected');

const beta = 'content/chapters/beta/index.md';
assert.equal(ref(beta, 'section', 'alpha/first-section').label, '1.1');
assert.equal(ref(beta, 'section', 'beta/first-section').label, '2.2');
assert.equal(ref(beta, 'section', 'first-section'), undefined, 'an ambiguous bare slug does not resolve');
console.log('book preset: repeated section names resolve by chapter');
