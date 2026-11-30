# AcademiSearch

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 5.3.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** bezonas interreton por serĉi (API-oj de la fontoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Unuigita akademia serĉilo en unu HTML-dosiero: 42 malfermacesaj fontoj, 8 interfacaj lingvoj.

**Funkcianta apo:** https://chiuta.github.io/AcademiSearch/

![Screenshot](screenshot.en.png)

## Kio ĝi estas

AcademiSearch estas apo en unu dosiero `index.html`, kiu samtempe serĉas en pluraj akademiaj fontoj (artikoloj, prepresaĵoj, libroj, tezoj, esplordatumoj) kaj montras la rezultojn en komuna fenestro. Por kelkaj el la fontoj la rezultoj estas akirataj rekte per API; por la ceteraj la apo proponas rektan ligilon al la serĉpaĝo de tiu portalo. Laŭ la teksto en la apo, ekzistas 42 fontoj: 11 kun vivaj rezultoj per API kaj 31 portaloj kun rekta ligilo.

## Funkcioj

- Interfaco en 8 lingvoj: rumana, angla, franca, germana, hispana, portugala, itala, hungara (butonoj RO / EN / FR / DE / ES / PT / IT / HU).
- Serĉaj antaŭagordoj: "Ĉiuj fontoj", "Studento / Doktoranto", "Esploristo / Instruisto", "Libroj kaj lernolibroj", "Rumanaj fontoj", "Latinidaj lingvoj".
- Panelo "Ŝaltitaj fontoj" kun individua marko de la fontoj.
- Filtriloj laŭ kategorio (Artikoloj, Prepresaĵo, Libroj, Tezoj, Datumoj) kaj laŭ lingvo (EN, RO, FR, DE, ES, PT, IT).
- Rezultoj kun la filtriloj "Kun PDF" kaj "Kun DOI" kaj laŭgrada ŝargado de la rezultoj.
- Kampo "DOI / URL" kun la butonoj "Open Access" kaj "Unpaywall": la apo serĉas malfermacesan version per CrossRef (se DOI mankas), Unpaywall, OpenAIRE kaj serĉo laŭ titolo en Unpaywall.
- Nedevigaj kampoj por API-ŝlosilo de CORE kaj API-ŝlosilo de Semantic Scholar.
- Eksporto de la filtritaj rezultoj al BibTeX, RIS aŭ CSV (dosiero kreita loke en la retumilo, sen retaj petoj). La listo de aŭtoroj estas eksportata tiel, kiel la fonto resendas ĝin (kelkaj fontoj mallongigas la liston), kaj CSV-kampoj komencantaj per `=`, `+`, `-` aŭ `@` estas neŭtraligitaj.
- La kampo "DOI / URL" purigas la prefiksojn (`doi:`, `https://doi.org/`) kaj montras klaran mesaĝon kiam la DOI-formato estas nevalida.
- La klavo `/` movas la fokuson al la serĉkampo; la serĉoj de la nuna seanco estas proponataj (nenio estas konservata).
- Fenestro "Juraj kondiĉoj kaj GDPR", montrata en la interfaca lingvo: la rumana teksto estas la originalo; la tradukoj al la aliaj 7 lingvoj (11 sekcioj) estas aŭtomataj, aldonas neniujn klaŭzojn kaj **bezonas kontrolon far jura specialisto**.
- La priskriboj de la 42 fontoj (ĉipoj, ŝvebaj indikoj, sekciaj titoloj kaj portalaj kartoj) estas haveblaj en ĉiuj 8 lingvoj; la tradukoj krom RO kaj EN estas aŭtomataj kaj ne estis kontrolitaj de denaskaj parolantoj.
- **Zotero (5.1.0):** butono "Zotero" (rezultoj kaj biblioteko) elŝutas la liston kiel RIS, kiun Zotero importas (File → Import…). Ĉiu rezulta karto portas ankaŭ nevideblajn metadatenojn COinS (`Z3988`), por ke Zotero Connector povu rekoni la erojn en la paĝo. Loke, sen reto. **Rekta puŝo (push) al funkcianta Zotero ne estas realigita kaj ne estos**: la loka konektilo de Zotero aŭskultas ĉe `127.0.0.1:23119`, kaj la CSP de la paĝo (`connect-src` limigita al la listigitaj API-gastigantoj) malpermesas konektiĝon al ĝi; malstriktigi la CSP por permesi localhost estis intence ne farita (tio malfortigus la politikon por ĉiu vizitanto, kaj ne eblus testi sen vera Zotero). Uzu la RIS-elŝuton aŭ Zotero Connector en la paĝo markita per COinS.
- **Senpagaj PDF-oj amase (5.1.0):** la butono "Free PDFs (Unpaywall)" laŭpete serĉas ĝis 25 filtritajn rezultojn, kiuj havas DOI sed ne PDF (3 petoj samtempe) kaj aldonas nur veran `url_for_pdf` de Unpaywall. Tio sendas tiujn DOI al `api.unpaywall.org` (jam en la supra listo de gastigantoj); nenio estas sendata se vi ne premas la butonon.

## Novaj funkcioj (4.1.0)

- **Ordigo laŭ graveco** de la filtritaj rezultoj en la rezulta fenestro: loka serĉo (BM25, toleremo al tajperaroj, diakritaj signoj ignorataj) super la jam akiritaj titoloj kaj resumoj; la malnova laŭvorta kongruo restas. Ĝi faras neniujn retajn petojn.
- **"Mia biblioteko"**: butonoj konservi/forigi sur ĉiu karto; fenestro kun serĉo en la biblioteko, eksporto al BibTeX / RIS / CSV kaj dupaŝa forigo. Maksimume 500 registroj, konservitaj nur en ĉi tiu retumilo.
- Rezerva kopio `.fff.json` (la komuna modulo "fff-kit", loka, sen reto): ĝi malfermiĝas el la dialogo, kiu aperas kiam oni alklakas la version en la piedlinio (eksporto, eksporto ĉifrita per pasvorto, importo kun konfirmo, forigo de la datumoj de la apo). La kopio inkluzivas la bibliotekon kaj la interfacan lingvon.
- La novaj bibliotekaj tekstoj estas en la rumana, angla, franca, germana, hispana, portugala, itala kaj hungara; **la tradukoj ne estis kontrolitaj de denaskaj parolantoj.**

## Uzogvidilo

1. Malfermu la paĝon kaj elektu la interfacan lingvon el la supra angulo (RO, EN, FR, DE, ES, PT, IT, HU).
2. Elektu antaŭagordon (ekzemple "Studento / Doktoranto") aŭ malfermu "Ŝaltitaj fontoj" kaj mane markuj la dezirindajn fontojn.
3. Laŭvole, mallarĝigu laŭ KATEGORIO kaj LINGVO.
4. Tajpu la terminon en la serĉkampo kaj premu Enter aŭ la butonon "SEARCH".
5. En la rezulta fenestro uzu la filtrilojn "Kun PDF" / "Kun DOI"; fermu per "Close" aŭ la klavo Escape.
6. Por konata artikolo, algluu la DOI aŭ URL en la kampon "DOI / URL" kaj premu "Open Access" (aŭ "Unpaywall").
7. Por CORE kaj Semantic Scholar vi povas enmeti la API-ŝlosilon kaj premi "Save" (la ŝlosiloj estas nedevigaj).

## Privateco kaj reto

- Loke: la interfaca lingvo estas konservata en `localStorage` (`academisearch.lang`); la persona biblioteko en `localStorage` (`academisearch.library`, maksimume 500 registroj, ĝi ne forlasas la retumilon); la enmetitaj API-ŝlosiloj estas konservataj en `sessionStorage` kaj malaperas kiam la langeto estas fermita. La apo ne uzas kuketojn (cookies).
- Reto: la apo NE estas senreta. Ĉe ĉiu serĉo, la serĉita termino estas sendata al la aktivaj eksteraj servoj, rekte el la retumilo: OpenAlex, CrossRef, CORE, Semantic Scholar, arXiv, Europe PMC (ebi.ac.uk), DOAJ, Zenodo, Open Library, Internet Archive, Project Gutenberg (gutendex.com). Per "Open Access" / "Unpaywall" estas kontaktataj CrossRef, Unpaywall kaj OpenAIRE.
- CORS-prokurilo (opt-in, defaŭlte malŝaltita): arXiv kaj Semantic Scholar estas pridemandataj rekte. Nur se vi eksplicite markas "Allow the public proxy allorigins.win" (apud la kampoj de API-ŝlosiloj; validas dum la langeto) kaj la retumilo blokas la rektan peton (CORS), tiu peto estas resendata tra `api.allorigins.win`, kiu povas vidi la URL de la peto (la serĉitan terminon). La API-ŝlosiloj neniam pasas tra la prokurilo.
- Petoj al Unpaywall inkluzivas la kontaktan adreson de la funkciigisto (`academisearch@alexio.tf`). OpenAlex anstataŭis sian "polite pool" per senpagaj API-ŝlosiloj en februaro 2026 kaj ignoras `mailto`: bazaj petoj funkcias sen ŝlosilo, kaj vi povas aldoni vian propran nedevigan ŝlosilon el la piedlinio (konservata nur en ĉi tiu retumilo).
- La portaloj kun rekta ligilo estas kontaktataj nur se vi malfermas la ligilon.
- Tiparoj/CDN: kontrolite en la revizio (2026-10-10): ne estas skriptoj, tiparoj aŭ stiloj ŝargataj de CDN; la tiparoj estas enkonstruitaj, kaj la CSP-politiko de la paĝo (`connect-src`; `script-src` kun haketo, sen `unsafe-inline`) limigas la petojn al la supraj gastigantoj.

## Loka funkciigo / senrete

Elŝutu `index.html` kaj malfermu ĝin en retumilo. La interfaco startas loke, sed serĉado postulas interretan konekton.

## Historio / Changelog

### 5.1.1 — 2026-10-27
- Nur dokumentaro: la rekta puŝo al funkcianta Zotero estas dokumentita kiel ne realigita (la CSP malpermesas konektiĝon al `127.0.0.1:23119` kaj ĝi ne estis malstriktigita). Neniu kodŝanĝo.

### 5.1.0 — 2026-10-27
- Eksporto al Zotero (RIS) kaj nevideblaj metadatenoj COinS sur la kartoj por Zotero Connector.
- Butono "Free PDFs (Unpaywall)": masa serĉo (maks. 25, laŭpete) por rezultoj kun DOI kaj sen PDF.
- Jam ĉeestas ekde 5.0.0 (la recenzo petis ilin): inter-fonta deduplikado laŭ DOI, Unpaywall-butono por ĉiu karto.
- Ne farite: rekta puŝo al funkcianta Zotero (bezonas testadon kun vera Zotero).
- Nova testo: `tests/zotero-oa.test.mjs`.

### 5.0.0 — 2026-10-26

- **Esplordosierujoj** en Mia biblioteko: kreu dosierujojn (maks. 30), movu referencojn inter ili, aldonu personan noton al ĉiu; novaj konservoj iras al la aktiva dosierujo. Eksportu dosierujon kiel BibTeX/RIS/CSV aŭ **Markdown** (kun notoj). Konservita loke.
- **Inter-fonta deduplikado**: la sama verko resendita de pluraj API-oj estas montrata unufoje (laŭ DOI aŭ, sen DOI, titolo + jaro + unua aŭtoro); mankantaj PDF/resumo/DOI estas kompletigitaj el la aliaj fontoj kaj la karto montras kie alie ĝi troviĝis.
- **Citreto** (OpenAlex, laŭpete): grafeo de referencoj kaj citantaj verkoj kun listoj, sumoj kaj konservo en la bibliotekon per unu alklako. La kovro de OpenAlex estas nekompleta, kaj la interfaco diras tion.

### 4.3.12 — 2026-10-23
- La konservaj ŝlosiloj nun portas la prefikson de la apo (`academisearch.lang`, `academisearch.library`); ekzistantaj datumoj (lingvo, konservita biblioteko) estas aŭtomate migrataj ĉe starto, kaj malnovaj `.fff.json` kopioj ankoraŭ povas esti importataj.
- fff-kit 1.2.0: riparita neprefiksita konservo

### 4.3.10 — 2026-10-22
- fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco

### 4.3.9 — 2026-10-22
- Alirebleco: klara fokusa ringo sur la ĉefa serĉkampo kaj sur la kampoj de DOI, API-ŝlosilo, biblioteko kaj interna serĉo (kontrasto de almenaŭ 3:1).

### 4.3.8 — 2026-10-22
- Tuŝceloj: la piedlinia butono "Mia biblioteko" nun estas almenaŭ 28 px alta (riparo de CSS-specifeco).

### 4.3.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking

### 4.3.6 — 2026-10-22
- Stato por ĉiu fonto en la rezulta fenestro: ĉiu API-fonto montras OK, rate limit, timeout aŭ blocked/CORS, plus videblan butonon "Retry failed sources" kun backoff (2 s, 4 s…).
- Seanca kaŝmemoro en memoro de rezultoj laŭ fonto kaj peto (malpli da 429-eraroj ĉe ripetitaj serĉoj).
- Poŝtelefono: neniu teksto sub 12 px kaj tuŝceloj de almenaŭ 24 px (WCAG 2.5.8).

### 4.3.5 — 2026-10-22
- Traduka riparo: la priskribo (kaj nomo) en la travidebla panelo nun sekvas la interfacan lingvon.

### 4.3.4 — 2026-10-22
- La paĝa titolo, la nombrilo "Searching…" kaj la aria-label de la biblioteka serĉo nun sekvas la interfacan lingvon.

### 19 oktobro 2026 (v4.3.1–4.3.3)
- La priskriboj de la 42 fontoj kaj la fenestro "Juraj kondiĉoj kaj GDPR" estas tradukitaj al ĉiuj 8 lingvoj (la rumana jura teksto restas la originalo; la tradukoj bezonas juran kontrolon).
- Riparite: la dialogo "Mia biblioteko" ne havis temajn kolorojn (nelegebla teksto en la malhela temo); ĝi nun uzas la temajn variablojn.

### 18 oktobro 2026 (v4.2.0)
- Nova: enira ligilo `#q=<term>` (ekz. el Nota Zero), kiu nur antaŭplenigas la serĉkampon; la serĉo ne startas memstare, kaj la fragmento estas forigita el la adreso post legado.

### 18 oktobro 2026 (v4.1.1)
- Fontoj, kiuj ne plu restas ruĝaj/blokitaj: arXiv (sen CORS) aŭtomate ŝanĝiĝas al la arXiv-prepresaĵoj en OpenAlex; CORE sen ŝlosilo ŝanĝiĝas al OpenAIRE, poste al la OA-deponejoj en OpenAlex; Semantic Scholar reprovas post 429 kaj poste ŝanĝiĝas al OpenAlex; Gutenberg havas 8 s tempolimon kaj rezervon al la kolekto Gutenberg en Archive.org.
- Ĉiu fonto havas 30 s tempolimon, kaj la kialo de la eraro aperas kiel ŝveba indiko sur la ruĝa ĉipo.

### 14 oktobro 2026 (v4.1.0)
- Loka ordigo laŭ graveco en la rezulta fenestro (FFF.search).
- "Mia biblioteko" (la `localStorage`-ŝlosilo `academisearch.library`) kun serĉo kaj eksporto al BibTeX/RIS/CSV.
- Rezerva kopio `.fff.json` per la komunaj moduloj (core, label, bundle, search); la versio montrata en la piedlinio.
- Novaj testoj: `tests/fff-r8.test.mjs`.

### 12 oktobro 2026 (v4.0.4)
- 4.0.4 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la apo

### 11 oktobro 2026 (v4.0.3)
- Riparite la detranĉiĝo de la butono SEARCH sur 360 px ekranoj kaj pligrandigitaj la malgrandaj tuŝceloj (butonoj, filtriloj, markobutonoj).
- La klavo "/" movas la fokuson al la serĉkampo; la serĉoj de la nuna seanco aperas kiel proponoj (nur en memoro, ne konservataj).

### 11 oktobro 2026 (v4.0.3)
- Sekureco: ĉiuj 34 enliniaj atributoj `on*` estis anstataŭigitaj per delegita dispeĉero (`data-act` + unu aŭskultanto); la CSP-politiko nun uzas `script-src` kun haketo, sen `'unsafe-inline'` por skriptoj.
- Eksporto de la filtritaj rezultoj al BibTeX / RIS / CSV; mesaĝoj en ĉiuj 7 lingvoj.
- Validigo kaj purigado de la DOI-kampo, kun alirebla erarmesaĝo (`role="status"`).

### 11 oktobro 2026 (v4.0.1)
- Alirebleco: la enhavo estas envolvita en <main>, la fontoj nun estas elementoj kun valida rolo `checkbox` (axe: 0 malobservoj).
- Kopirajta averto aldonita al la fontoj 101books.club kaj Scribd Downloader (priskribo/ŝveba indiko), klarigante ke ili ne estas malfermacesaj fontoj.
- La versio en la fenestro "Juraj kondiĉoj" kaj la ĝisdatiga dato: 4.0.1, 11 oktobro 2026.

## Licenco

MIT — vidu la dosieron LICENSE

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

AcademiSearch estas metaserĉilo en unu HTML-dosiero super 42 malfermacesaj akademiaj fontoj (11 kun vivaj API-rezultoj, 31 kiel portaloj kun rekta ligilo), kun 8-lingva interfaco. Ĝi ne estas senreta: serĉoj iras rekte el la retumilo al triaj API-oj, kaj arXiv/Semantic Scholar povas uzi la CORS-prokurilon allorigins.win nur se vi eksplicite markas opt-in markobutonon (defaŭlte malŝaltita). Nur la interfaca lingvo (localStorage) kaj nedevigaj API-ŝlosiloj (sessionStorage) estas konservataj. Licenco MIT. Filtritaj rezultoj povas esti eksportataj kiel BibTeX, RIS aŭ CSV (kreitaj loke).

Revizio de rondo 2 (2026-10-11): la prokurilo allorigins.win fariĝis opt-in. Revizio: 2026-10-10 — kontrolitaj la kodo (retaj petoj, eskapo de API-rezultoj, CORS-prokurilo: API-ŝlosiloj estas senditaj nur en la rekta kapo, neniam tra la prokurilo), alirebleco (axe) kaj funkciado (senreta serĉo: fontaj eraroj estas traktataj). La nombro "42 fontoj" kongruas: 11 API + 31 portaloj.
