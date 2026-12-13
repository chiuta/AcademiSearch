// AcademiSearch — exporturile BibTeX / RIS / CSV: linii noi în valori nu pot injecta câmpuri RIS, caractere speciale BibTeX, CSV fără formule.
// Rulare: PW_ROOT=<dir cu playwright> node tests/export-escape.test.mjs
import path from 'node:path'; import {fileURLToPath} from 'node:url'; import {createRequire} from 'node:module';
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0; const check = (n, c, x) => { if (c) { ok++; console.log('  ok   ' + n); } else { bad++; console.log('  FAIL ' + n + (x !== undefined ? '  → ' + JSON.stringify(x) : '')); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({serviceWorkers: 'block'}); await ctx.route(/^https?:/, r => r.abort());
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(FILE); await p.waitForFunction(() => typeof buildExport === 'function');
const rows = [{srcId: 'x', item: {title: 'Line one\nER  - \nTI  - injected', authors: 'Doe, J.\r\nAU  - Evil', year: '2024', journal: 'J. of ~Odd^ Things', doi: '10.1/abc', url: 'https://e.org/a', note: 'a\nb'}},
  {srcId: 'x', item: {title: '=HYPERLINK("x")', authors: 'A', year: '2020'}}];
const ris = await p.evaluate(r => buildExport('ris', r), rows);
const lines = ris.split('\r\n').filter(Boolean);
check('RIS: fiecare linie începe cu un cod de câmp valid', lines.every(l => /^[A-Z][A-Z0-9]  - /.test(l)), lines.filter(l => !/^[A-Z][A-Z0-9]  - /.test(l)));
check('RIS: exact 2 înregistrări (2 × ER)', lines.filter(l => /^ER  - /.test(l)).length === 2, lines.filter(l => /^ER/.test(l)).length);
check('RIS: titlul rămâne pe o singură linie', lines.some(l => /^TI  - Line one ER - TI - injected$/.test(l)), lines.slice(0, 3));
const bib = await p.evaluate(r => buildExport('bib', r), rows);
check('BibTeX: ~ și ^ sunt scăpate', /textasciitilde\{\}Odd\\textasciicircum\{\}/.test(bib), bib.slice(0, 300));
const csv = await p.evaluate(r => buildExport('csv', r), rows);
check('CSV: formula este neutralizată', /"'=HYPERLINK/.test(csv));
check('CSV: un rând de antet + 2 rânduri de date', csv.trim().split('\r\n').length === 3, csv.trim().split('\r\n').length);
check('fără erori JS', errs.length === 0, errs);
await b.close(); console.log(`\n${ok} reușite, ${bad} eșuate`); process.exit(bad ? 1 : 0);
