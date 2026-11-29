// AcademiSearch 5.4.0 — export CSL JSON (rezultate + bibliotecă) și deduplicarea bibliotecii (DOI / titlu normalizat), pe date SINTETICE.
// Rulare: node tests/csl-dedup.test.mjs
import path from 'node:path';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0;
const check = (n, c, x) => { if (c) { ok++; console.log('  ok   ' + n); } else { bad++; console.log('  FAIL ' + n + (x !== undefined ? '  → ' + JSON.stringify(x) : '')); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1100, height: 900}, acceptDownloads: true, serviceWorkers: 'block'});
const hosts = new Set();
await ctx.route(/^https?:/, (r) => { hosts.add(new URL(r.request().url()).host); return r.abort(); });
const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('dialog', (d) => d.dismiss());
await page.goto(FILE); await page.waitForTimeout(1000);

console.log('CSL JSON — mapare pe date sintetice');
const csl = await page.evaluate(() => JSON.parse(buildExport('csl', [
  {srcId: 'crossref', item: {title: 'Sinteza „ȘTIINȚĂ” & <test>', authors: 'Popescu, Ana; Ionescu, Dan; Organizația Fictivă', year: '2021', journal: 'Revista Sintetică', doi: 'https://doi.org/10.9999/ABC.1', url: 'https://example.org/a', abstract: 'Rezumat sintetic.', note: 'notă\nsintetică'}},
  {srcId: 'arxiv', item: {title: 'Preprint sintetic', authors: 'Doe, J', year: '2022'}},
  {srcId: 'oplib', item: {title: 'Carte sintetică', authors: '', year: ''}},
  {srcId: 'nesursa', item: {title: 'Fără sursă', url: 'javascript:alert(1)', doi: '10.9999/abc.1'}}
])));
check('4 înregistrări', csl.length === 4, csl.length);
check('articol: tip, titlu cu diacritice păstrat', csl[0].type === 'article-journal' && csl[0].title === 'Sinteza „ȘTIINȚĂ” & <test>');
check('autori: „Familie, Prenume” → family/given, altfel literal', JSON.stringify(csl[0].author) === JSON.stringify([{family: 'Popescu', given: 'Ana'}, {family: 'Ionescu', given: 'Dan'}, {literal: 'Organizația Fictivă'}]), csl[0].author);
check('an, container-title, DOI normalizat (fără prefix, minuscule)', csl[0].issued['date-parts'][0][0] === 2021 && csl[0]['container-title'] === 'Revista Sintetică' && csl[0].DOI === '10.9999/abc.1');
check('id din DOI; abstract; note pe o linie; source = numele sursei', csl[0].id === 'doi:10.9999/abc.1' && csl[0].abstract === 'Rezumat sintetic.' && csl[0].note === 'notă sintetică' && typeof csl[0].source === 'string' && csl[0].source.length > 0, csl[0]);
check('preprint → tip „article”; carte → „book”', csl[1].type === 'article' && csl[2].type === 'book', [csl[1].type, csl[2].type]);
check('fără autori/an: câmpurile lipsesc (nu goale)', !('author' in csl[2]) && !('issued' in csl[2]));
check('sursă necunoscută → „document”; URL nehttp ignorat', csl[3].type === 'document' && !('URL' in csl[3]));
check('id-uri unice (același DOI de două ori)', new Set(csl.map((c) => c.id)).size === 4, csl.map((c) => c.id));

console.log('Descărcare CSL din rezultate');
await page.evaluate(() => {
  openResultsModal('sintetic');
  addResults('crossref', [{title: 'Rețele sintetice de test', authors: 'Popescu, Ana', year: '2020', doi: '10.1/x1', url: 'https://example.org/1'}, {title: 'Un alt titlu sintetic complet', authors: 'Ionescu, Dan', year: '2019', url: 'https://example.org/2'}]);
});
await page.waitForTimeout(300);
const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#rmExport button[data-exp=csl]')]);
const fileCsl = JSON.parse(fs.readFileSync(await dl.path(), 'utf8'));
check('fișier .json cu 2 înregistrări', /\.json$/.test(dl.suggestedFilename()) && fileCsl.length === 2, dl.suggestedFilename());
check('mesaj de export afișat', /2/.test(await page.textContent('#rmExportMsg')));

console.log('Deduplicare bibliotecă (DOI / titlu normalizat), date sintetice');
const L = (o) => ({k: '', title: '', authors: '', year: '', journal: '', doi: '', url: '', pdf: '', abstract: '', src: 'crossref', saved: '2026-11-29', f: '', note: '', ...o});
const recs = [
  L({title: 'Gravitație cuantică: un ghid sintetic', authors: 'Popescu, Ana', year: '2020', doi: '10.5555/qg', note: 'prima'}),
  L({title: 'Gravitatie cuantica - un ghid sintetic', authors: 'Popescu, A.', year: '2020', abstract: 'Rezumat mai lung decât lipsa.', note: 'a doua', f: 'Teza'}),
  L({title: 'Alt text', authors: 'Ionescu, Dan', year: '2018', doi: 'https://doi.org/10.5555/QG'}),
  L({title: '量子重力入门综述（合成）', authors: 'Li, Wei', year: '2021'}),
  L({title: '深度学习基础教程（合成数据）', authors: 'Wang, Fang', year: '2021'}),
  L({title: 'Același titlu lung dar altă autoare', authors: 'Brown, T', year: '2020'}),
  L({title: 'Același titlu lung dar altă autoare', authors: 'Smith, J', year: '2020'}),
  L({title: 'Același titlu lung dar altă autoare', authors: 'Smith, J', year: '2015'}),
  L({title: 'Același titlu lung dar altă autoare!', authors: 'Smith, J.', year: '2020', url: 'https://example.org/dup'}),
  L({title: 'Two DOIs', authors: 'X, Y', year: '2020', doi: '10.1/a'}),
  L({title: 'Two DOIs', authors: 'X, Y', year: '2020', doi: '10.1/b'})
];
const r = await page.evaluate((recs) => { const o = dedupeLib(recs); return {n: o.list.length, merged: o.merged, list: o.list}; }, recs);
check('11 intrări → 8 (3 dubluri unite: DOI în două grafii, titlu cu/fără diacritice, același titlu+autor+an)', r.n === 8 && r.merged === 3, [r.n, r.merged]);
const g = r.list[0];
check('prima: DOI păstrat, cheie doi:, rezumat completat, notele unite, dosar completat', g.doi === '10.5555/qg' && g.k === 'doi:10.5555/qg' && g.abstract.startsWith('Rezumat') && g.note === 'prima · a doua' && g.f === 'Teza', g);
check('titlurile CJK diferite NU se unesc (cheia veche „t:|2021” le-ar fi unit)', r.list.filter((x) => /量子|深度/.test(x.title)).length === 2);
check('același titlu: autor diferit sau an diferit NU se unesc; același autor+an da', r.list.filter((x) => x.title === 'Același titlu lung dar altă autoare').length === 3, r.list.map((x) => x.title + '|' + x.authors + '|' + x.year));
check('DOI-uri diferite cu același titlu NU se unesc', r.list.filter((x) => x.title === 'Two DOIs').length === 2);
const vf = await page.evaluate((recs) => {
  localStorage.setItem('academisearch.library', JSON.stringify(recs.slice(0, 2).map((x, i) => ({...x, k: i ? 't:gravitatie|2020' : 'doi:10.5555/qg'}))));
  libLoad();
  return {sameTitleNoDoi: libHas({title: 'GRAVITAȚIE CUANTICĂ: un ghid sintetic!', year: '2020', authors: 'Popescu, A.'}), other: libHas({title: 'Cu totul alt titlu de test', year: '2020'}), cjk: libHas({title: '量子重力入门综述（合成）', year: '2021', authors: 'Li, Wei'})};
}, recs);
check('libHas găsește aceeași lucrare (diacritice/majuscule/punctuație), nu pe altele', vf.sameTitleNoDoi === true && vf.other === false && vf.cjk === false, vf);

console.log('Butonul „Curăță dublurile” + export CSL din bibliotecă');
await page.evaluate((recs) => { localStorage.setItem('academisearch.library', JSON.stringify(recs.map((x, i) => ({...x, k: 'k' + i})))); libLoad(); openLib(); libRender(); }, recs);
await page.waitForTimeout(300);
await page.click('#libDedupBtn'); await page.waitForTimeout(200);
check('mesaj cu numărul de dubluri unite', /3/.test(await page.textContent('#libMsg')), await page.textContent('#libMsg'));
check('biblioteca persistată cu 8 intrări', await page.evaluate(() => JSON.parse(localStorage.getItem('academisearch.library')).length) === 8);
await page.click('#libDedupBtn'); await page.waitForTimeout(150);
check('a doua apăsare: „nu există dubluri”', /nu există dubluri|no duplicates/i.test(await page.textContent('#libMsg')), await page.textContent('#libMsg'));
const [dl2] = await Promise.all([page.waitForEvent('download'), page.click('button[data-act=libExport][data-a=\'["csl"]\']')]);
const libCsl = JSON.parse(fs.readFileSync(await dl2.path(), 'utf8'));
check('export CSL bibliotecă: 8 înregistrări, rezumatul inclus', libCsl.length === 8 && libCsl.some((c) => c.abstract && c.abstract.startsWith('Rezumat')), libCsl.length);

console.log('Rețea și erori');
check('nicio cerere de rețea declanșată de export/deduplicare', hosts.size === 0, [...hosts]);
check('fără pageerror', errs.length === 0, errs);
await b.close();
console.log(`\nAcademiSearch csl-dedup: ${ok} ok, ${bad} eșuate`);
process.exit(bad ? 1 : 0);
