#!/usr/bin/env node
/* Writes one tailored résumé PDF per job card into private/tailored-resumes/ (a folder that is never committed).

   Usage: node tools/make-resumes.mjs            every job with a tailored version
          node tools/make-resumes.mjs strong-B4  only the cards named

   It uses the same engine as the page (assets/resume-engine.js), the tailoring text in
   research/tailored-resumes.json and the personal details and checklist answers in
   private/candidate.private.json. Without that private file the PDFs carry placeholders and are not sendable. */
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const E = createRequire(import.meta.url)(join(root, 'assets', 'resume-engine.js'));
const read = p => JSON.parse(readFileSync(join(root, p), 'utf8'));

const tailored = read('research/tailored-resumes.json');
const privPath = 'private/candidate.private.json';
const priv = existsSync(join(root, privPath)) ? read(privPath) : null;
if (!priv) console.warn('No private/candidate.private.json: the PDFs will carry placeholder details.');
const confirm = (priv && priv.confirm) || {};

// job titles and employers come from the page's data file, which the site builder writes
const dataJs = readFileSync(join(root, 'assets', 'tailored-data.js'), 'utf8');
const data = JSON.parse(dataJs.slice(dataJs.indexOf('window.RZ_DATA=') + 15, dataJs.lastIndexOf(';')));

const only = process.argv.slice(2);
const out = join(root, 'private', 'tailored-resumes');
mkdirSync(out, { recursive: true });
let n = 0, long = [];
for (const [id, t] of Object.entries(data.jobs)) {
  if (only.length && !only.includes(id)) continue;
  const doc = E.compose(t, priv, confirm, {});
  const layout = E.layout(doc);
  const pdf = E.toPDF(layout, { title: doc.name + ' - Resume', author: doc.name, subject: doc.job.title });
  writeFileSync(join(out, id + '_' + E.fileName(doc)), Buffer.from(pdf));
  if (layout.pages.length > 1) long.push(id);
  n++;
}
const general = Object.assign({}, tailored.families.credit, { title: '', company: '', aim: '' });
if (!only.length) {
  const doc = E.compose(general, priv, confirm, {});
  writeFileSync(join(out, '_general_' + E.fileName(doc)), Buffer.from(E.toPDF(E.layout(doc), { title: doc.name + ' - Resume', author: doc.name })));
}
console.log(`${n} tailored résumés written to private/tailored-resumes/` + (long.length ? `; longer than one page: ${long.join(', ')}` : '; all fit on one page'));
