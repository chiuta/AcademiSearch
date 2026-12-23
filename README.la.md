# AcademiSearch

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 5.3.3 · **Ultimo renovatum:** 2026-11-22

**Status:** stabilis · **Sine rete:** interretem ad quaerendum requirit (API fontium)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Unum instrumentum quaerendi academicum in uno plano HTML: 42 fontes aperti, 8 linguae interfaciei.

**Applicatio viva:** https://chiuta.github.io/AcademiSearch/

![Screenshot](screenshot.en.png)

## Quid sit

AcademiSearch est applicatio in uno plano `index.html`, quae simul plures fontes academicos (articulos, praeimpressa, libros, theses, data investigationis) interrogat et eventus in communi fenestra ostendit. Pro quibusdam fontibus eventus directe per API accipiuntur; pro ceteris applicatio nexum directum ad paginam quaerendi illius portae praebet. Secundum textum in applicatione sunt 42 fontes: 11 cum eventibus vivis per API et 31 portae cum nexu directo.

## Facultates

- Interfacies in 8 linguis: Romanice, Anglice, Gallice, Germanice, Hispanice, Lusitanice, Italice, Hungarice (bullae RO / EN / FR / DE / ES / PT / IT / HU).
- Praeconfigurationes quaerendi: "Omnes fontes", "Discipulus / Doctorandus", "Investigator / Docens", "Libri et manualia", "Fontes Romanici", "Linguae Romanicae".
- Tabula "Fontes activati" cum singulorum fontium notatione.
- Colatoria per categoriam (Articuli, Praeimpressum, Libri, Theses, Data) et per linguam (EN, RO, FR, DE, ES, PT, IT).
- Eventus cum colatoriis "Cum PDF" et "Cum DOI" et progressiva eventuum onerandi ratio.
- Campus "DOI / URL" cum bullis "Open Access" et "Unpaywall": applicatio versionem aperti accessus quaerit per CrossRef (si DOI deest), Unpaywall, OpenAIRE et quaestionem per titulum in Unpaywall.
- Campi facultativi pro clave API CORE et clave API Semantic Scholar.
- Exportatio eventuum colatorum in BibTeX, RIS vel CSV (plana localiter in navigatro generata, sine petitionibus retis). Index auctorum exportatur ut fons eum reddit (quidam fontes indicem truncant), et campi CSV a `=`, `+`, `-` vel `@` incipientes neutrantur.
- Campus "DOI / URL" praefixa (`doi:`, `https://doi.org/`) purgat et nuntium clarum ostendit cum forma DOI invalida est.
- Clavis `/` focum ad campum quaerendi movet; quaestiones sessionis praesentis suggeruntur (nihil servatur).
- Fenestra "Condiciones iuridicae et GDPR", in lingua interfaciei ostensa: textus Romanicus est exemplar primigenium; translationes in ceteras 7 linguas (11 sectiones) automaticae sunt, nullas clausulas addunt et **recognitione periti iuridici egent**.
- Descriptiones 42 fontium (signa, monita, tituli sectionum et tesserae portarum) in omnibus 8 linguis praesto sunt; translationes praeter RO et EN automaticae sunt nec a locutoribus nativis comprobatae.
- **Zotero (5.1.0):** bulla "Zotero" (eventus et bibliotheca) indicem ut RIS deponit, quem Zotero importat (File → Import…). Quaeque tessera eventus metadata quoque invisibilia COinS (`Z3988`) gerit, ut Zotero Connector res in pagina agnoscere possit. Localiter, sine rete. **Impulsus (push) directus ad Zotero currens non est effectus neque fiet**: nexus localis Zotero ad `127.0.0.1:23119` auscultat, et CSP paginae (`connect-src` ad hospites API enumeratos limitatum) coniunctionem cum eo vetat; CSP ad localhost permittendum laxare consulto non factum est (politicam pro omni visitatore debilitaret, nec sine vero Zotero probari posset). Utere depositione RIS vel Zotero Connector in pagina COinS notata.
- **PDF gratuita acervatim (5.1.0):** bulla "Free PDFs (Unpaywall)" rogatu usque ad 25 eventus colatos, qui DOI habent sed PDF non habent, quaerit (3 petitiones simul) et solum verum `url_for_pdf` ab Unpaywall adiungit. Hoc illa DOI ad `api.unpaywall.org` mittit (iam in indice hospitum supra); nihil mittitur nisi bullam premis.

## Novae facultates (4.1.0)

- **Ordinatio secundum pertinentiam** eventuum colatorum in fenestra eventuum: quaestio localis (BM25, tolerantia errorum scribendi, signa diacritica neglecta) in titulis et summariis iam acceptis; vetus congruentia litteralis manet. Nullas petitiones retis facit.
- **"Bibliotheca mea"**: bullae servandi/removendi in qualibet tessera; fenestra cum quaestione in bibliotheca, exportatione BibTeX / RIS / CSV et deletione duorum graduum. Maximum 500 monumenta, in hoc solo navigatro servata.
- Exemplar subsidiarium `.fff.json` (modulus communis "fff-kit", localis, sine rete): ex dialogo aperitur qui apparet cum versionem in pede paginae premis (exportatio, exportatio verbo arcano cryptata, importatio cum confirmatione, deletio datorum applicationis). Exemplar bibliothecam et linguam interfaciei continet.
- Novi textus bibliothecae sunt Romanice, Anglice, Gallice, Germanice, Hispanice, Lusitanice, Italice et Hungarice; **translationes a locutoribus nativis non sunt comprobatae.**

## Manuale usus

1. Aperi paginam et linguam interfaciei ex angulo superiore elige (RO, EN, FR, DE, ES, PT, IT, HU).
2. Elige praeconfigurationem (exempli gratia "Discipulus / Doctorandus") vel aperi "Fontes activati" et fontes quos vis manu nota.
3. Facultative, per CATEGORIAM et LINGUAM coarcta.
4. Terminum in campo quaerendi scribe et Enter vel bullam "SEARCH" preme.
5. In fenestra eventuum colatoria "Cum PDF" / "Cum DOI" adhibe; claude per "Close" vel clavem Escape.
6. Pro articulo noto, DOI vel URL in campum "DOI / URL" insere et "Open Access" (vel "Unpaywall") preme.
7. Pro CORE et Semantic Scholar clavem API inserere et "Save" premere potes (claves facultativae sunt).

## Secretum et rete

- Localiter: lingua interfaciei in `localStorage` servatur (`academisearch.lang`); bibliotheca personalis in `localStorage` (`academisearch.library`, maximum 500 monumenta, e navigatro non exit); claves API insertae in `sessionStorage` servantur et evanescunt cum tabula clauditur. Applicatio crustulis (cookies) non utitur.
- Rete: applicatio NON est sine rete. Cum qualibet quaestione, terminus quaesitus ad servitia externa activa mittitur, directe e navigatro: OpenAlex, CrossRef, CORE, Semantic Scholar, arXiv, Europe PMC (ebi.ac.uk), DOAJ, Zenodo, Open Library, Internet Archive, Project Gutenberg (gutendex.com). Cum "Open Access" / "Unpaywall", CrossRef, Unpaywall et OpenAIRE contactantur.
- Procurator CORS (opt-in, ex defectu inactivus): arXiv et Semantic Scholar directe interrogantur. Tantum si expresse notas "Allow the public proxy allorigins.win" (iuxta campos clavium API; valet per tabulae durationem) et navigatrum petitionem directam impedit (CORS), illa petitio per `api.allorigins.win` iterum mittitur, qui URL petitionis (terminum quaesitum) videre potest. Claves API numquam per procuratorem transeunt.
- Petitiones ad Unpaywall inscriptionem contactus operatoris (`academisearch@alexio.tf`) continent. OpenAlex suum "polite pool" mense Februario 2026 clavibus API gratuitis substituit et `mailto` neglegit: petitiones fundamentales sine clave operantur, et clavem tuam facultativam e pede paginae addere potes (in hoc solo navigatro servatam).
- Portae cum nexu directo tantum contactantur si nexum aperis.
- Typi/CDN: in recognitione comprobatum (2026-10-10): nulla scripta, typi vel styli ex CDN onerantur; typi inclusi sunt, et politica CSP paginae (`connect-src`; `script-src` cum hash, sine `unsafe-inline`) petitiones ad hospites supra scriptos limitat.

## Localiter / sine rete currere

Depone `index.html` et in navigatro aperi. Interfacies localiter incipit, sed quaestio nexum interretis requirit.

## Historia / Changelog

### 5.1.1 — 2026-10-27
- Documentatio tantum: impulsus directus ad Zotero currens ut non effectus documentatur (CSP coniunctionem cum `127.0.0.1:23119` vetat nec laxatum est). Nulla codicis mutatio.

### 5.1.0 — 2026-10-27
- Exportatio ad Zotero (RIS) et metadata invisibilia COinS in tesseris pro Zotero Connector.
- Bulla "Free PDFs (Unpaywall)": quaestio acervatim (max. 25, rogatu) pro eventibus cum DOI et sine PDF.
- Iam ab 5.0.0 praesentia (recognitio ea petiit): deduplicatio inter fontes per DOI, bulla Unpaywall per tesseram.
- Non factum: impulsus directus ad Zotero currens (probationem cum vero Zotero requirit).
- Nova probatio: `tests/zotero-oa.test.mjs`.

### 5.0.0 — 2026-10-26

- **Capsae investigationis** in Bibliotheca mea: capsas crea (max. 30), referentias inter eas move, notam personalem cuique adde; nova servata in capsam activam eunt. Capsam exporta ut BibTeX/RIS/CSV vel **Markdown** (cum notis). Localiter servatum.
- **Deduplicatio inter fontes**: idem opus a pluribus API redditum semel ostenditur (per DOI vel, sine DOI, titulus + annus + primus auctor); PDF/summarium/DOI deficientia ex aliis fontibus supplentur et tessera ostendit ubi alibi inventum sit.
- **Rete citationum** (OpenAlex, rogatu): graphum referentiarum et operum citantium cum indicibus, summis et servatione in bibliothecam uno ictu. Amplitudo OpenAlex incompleta est, et interfacies hoc dicit.

### 4.3.12 — 2026-10-23
- Claves repositionis nunc praefixum applicationis gerunt (`academisearch.lang`, `academisearch.library`); data exstantia (lingua, bibliotheca servata) in initio sponte migrantur, et exemplaria vetera `.fff.json` adhuc importari possunt.
- fff-kit 1.2.0: repositio sine praefixo correcta

### 4.3.10 — 2026-10-22
- fff-kit 1.1.4: metae tactus et minima magnitudo textus

### 4.3.9 — 2026-10-22
- Accessibilitas: anulus focalis clarus in campo quaerendi principali et in campis DOI, clavis API, bibliothecae et quaestionis internae (contrastus saltem 3:1).

### 4.3.8 — 2026-10-22
- Metae tactus: bulla "Bibliotheca mea" in pede paginae nunc saltem 28 px alta est (correctio specificitatis CSS).

### 4.3.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking

### 4.3.6 — 2026-10-22
- Status per fontem in fenestra eventuum: quisque fons API OK, rate limit, timeout vel blocked/CORS ostendit, praeterea bullam visibilem "Retry failed sources" cum backoff (2 s, 4 s…).
- Cella memoriae sessionis eventuum per fontem et quaestionem (pauciores errores 429 in quaestionibus repetitis).
- Mobile: nullus textus infra 12 px et metae tactus saltem 24 px (WCAG 2.5.8).

### 4.3.5 — 2026-10-22
- Correctio translationis: descriptio (et nomen) in tabula perspicuitatis nunc linguam interfaciei sequuntur.

### 4.3.4 — 2026-10-22
- Titulus paginae, numerator "Searching…" et aria-label quaestionis bibliothecae nunc linguam interfaciei sequuntur.

### 19 Octobris 2026 (v4.3.1–4.3.3)
- Descriptiones 42 fontium et fenestra "Condiciones iuridicae et GDPR" in omnes 8 linguas translatae sunt (textus iuridicus Romanicus exemplar primigenium manet; translationes recognitione iuridica egent).
- Correctum: dialogus "Bibliotheca mea" colores thematis non habebat (textus illegibilis in thema obscuro); nunc variabilibus thematis utitur.

### 18 Octobris 2026 (v4.2.0)
- Novum: nexus aditus `#q=<term>` (exempli gratia ex Nota Zero) qui tantum campum quaerendi praeimplet; quaestio per se non incipit, et fragmentum post lectionem ex inscriptione removetur.

### 18 Octobris 2026 (v4.1.1)
- Fontes qui non iam rubri/impediti manent: arXiv (sine CORS) sponte ad praeimpressa arXiv in OpenAlex transit; CORE sine clave ad OpenAIRE, deinde ad repositoria OA in OpenAlex transit; Semantic Scholar post 429 iterum temptat et deinde ad OpenAlex transit; Gutenberg limitem temporis 8 s habet et receptum ad collectionem Gutenberg in Archive.org.
- Quisque fons limitem temporis 30 s habet, et causa erroris ut monitum in signo rubro apparet.

### 14 Octobris 2026 (v4.1.0)
- Ordinatio localis secundum pertinentiam in fenestra eventuum (FFF.search).
- "Bibliotheca mea" (clavis `localStorage` `academisearch.library`) cum quaestione et exportatione BibTeX/RIS/CSV.
- Exemplar subsidiarium `.fff.json` per modulos communes (core, label, bundle, search); versio in pede paginae ostensa.
- Novae probationes: `tests/fff-r8.test.mjs`.

### 12 Octobris 2026 (v4.0.4)
- 4.0.4 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026 (v4.0.3)
- Correctum est ne bulla SEARCH in velis 360 px praecideretur, et metae tactus parvae auctae sunt (bullae, colatoria, cistulae).
- Clavis "/" focum ad campum quaerendi movet; quaestiones sessionis praesentis ut suggestiones apparent (in sola memoria, non servatae).

### 11 Octobris 2026 (v4.0.3)
- Securitas: omnia 34 attributa inline `on*` dispensatore delegato (`data-act` + unus auditor) substituta sunt; politica CSP nunc `script-src` cum hash adhibet, sine `'unsafe-inline'` pro scriptis.
- Exportatio BibTeX / RIS / CSV eventuum colatorum; nuntii in omnibus 7 linguis.
- Validatio et purgatio campi DOI, cum nuntio erroris accessibili (`role="status"`).

### 11 Octobris 2026 (v4.0.1)
- Accessibilitas: contentum in <main> involutum est, fontes nunc elementa cum munere valido `checkbox` sunt (axe: 0 violationes).
- Monitum de iure auctoris fontibus 101books.club et Scribd Downloader additum est (descriptio/monitum), clare ostendens eos non esse fontes aperti accessus.
- Versio in fenestra "Condiciones iuridicae" et dies renovationis: 4.0.1, 11 Octobris 2026.

## Licentia

MIT — vide plana LICENSE

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

AcademiSearch est instrumentum metaquaerendi in uno plano HTML super 42 fontes academicos aperti accessus (11 cum eventibus vivis API, 31 ut portae cum nexu directo), cum interfacie 8 linguarum. Non est sine rete: quaestiones directe e navigatro ad API tertiarum partium eunt, et arXiv/Semantic Scholar procuratore CORS allorigins.win uti possunt tantum si expresse cistulam opt-in notas (ex defectu inactiva). Tantum lingua interfaciei (localStorage) et claves API facultativae (sessionStorage) servantur. Licentia MIT. Eventus colati exportari possunt ut BibTeX, RIS vel CSV (localiter generati).

Recognitio gyri 2 (2026-10-11): procurator allorigins.win opt-in factus est. Recognitio: 2026-10-10 — comprobatus est codex (petitiones retis, escapatio eventuum API, procurator CORS: claves API tantum in capite directo mittuntur, numquam per procuratorem), accessibilitas (axe) et operatio (quaestio sine rete: errores fontium tractantur). Numerus "42 fontes" congruit: 11 API + 31 portae.
