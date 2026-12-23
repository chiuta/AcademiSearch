# AcademiSearch

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 5.3.3 · **Ultimo aktualizarimos:** 2026-11-22

**Statuso:** stabilo · **Offline:** trebul internet vaś o rodimos (API-urya le sursengere)

Ćhiba le interfaćakere: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh unitaro akademiko motor le rodimaskoro ande jekh HTML file: 42 sursa le putherdo accesosko, 8 ćhiba le interfaćakere.

**Aplikacia live:** https://chiuta.github.io/AcademiSearch/

![Screenshot](screenshot.en.png)

## So si

AcademiSearch si jekh aplikacia ande jekh file `index.html` savi rodel khetane maj but akademika sursa (artikuli, preprinturya, ćhiba, tezuri, datele le cercetarimaskere) thaj sikavel o rezultaturya ande jekh kolektivo prozoro. Vaś calipe le sursendar o rezultaturya lyen pe direkto prit jekh API; vaś le avre i aplikacia del jekh direkto link ko rodimaskiri paġina la portalakiri. Pala o lav ando aplikacia, si 42 sursa: 11 le rezultaturenca ande sasto vrema prit API thaj 31 portalurya le direkto linkosa.

## Funkcie

- Interfaća ande 8 ćhiba: romanikano, englezikano, frenćikano, nemćikano, spanikano, portugalikano, italikano, ungrikano (butoanurya RO / EN / FR / DE / ES / PT / IT / HU).
- Preseturya le rodimaskere: „Sa o sursa”, „Student / Doktorand”, „Cercetătoro / Dydaktiko personalo”, „Ćhiba thaj manualuri”, „Romanikane sursa”, „Romanikane ćhiba”.
- Jekh panelo „Aktivirime sursa” le individualo pućhlimasa le sursengero.
- Filtrurya pala kategoria (Artikuli, Preprint, Ćhiba, Tezuri, Datele) thaj pala ćhib (EN, RO, FR, DE, ES, PT, IT).
- Rezultaturya le filtrurenca „Le PDF” thaj „Le DOI” thaj progresivo încărkarimos le rezultaturengo.
- Jekh ćhand „DOI / URL” le butoanurenca „Open Access” thaj „Unpaywall”: i aplikacia rodel jekh versia ando putherdo access prit CrossRef (te naj o DOI), Unpaywall, OpenAIRE thaj jekh rodimos pala o anav ande Unpaywall.
- Opcionalo ćhandurya vaś jekh API-kluć CORE thaj jekh API-kluć Semantic Scholar.
- Eksporto le filtrime rezultaturengo ande BibTeX, RIS vaj CSV (jekh file kerdo lokalo ando brauzero, bi rețeaosko cerimos). I lista le autorengiri eksportisarel pe sar la delas i sursa (nesave sursa kurtinen i lista), thaj o CSV ćhandurya save incarkin le `=`, `+`, `-` vaj `@` si neutralizime.
- O ćhand „DOI / URL” ćhindo o prefikse (`doi:`, `https://doi.org/`) thaj sikavel jekh sasto mesaj kana o formato le DOI-ko naj valido.
- I tasta `/` mutarel o fokuso ko ćhand le rodimaskoro; o rodimata le akanutne sesionakere si propuse (ništo našti si ćhivdo).
- Jekh prozoro „Legale termenurya thaj GDPR”, sikado ande i ćhib le interfaćakiri: o romanikano teksto si o originalo; o prevodurya ande o aver 7 ćhiba (11 sekcie) si automatika, na ćhivel klauzule thaj **trebul te si verificime katar jekh legalo specialisto**.
- O deskriptie le 42 sursengere (ćipuri, tooltip-urya, sekcii-titluri thaj o kartele le portalurengere) si ando sa o 8 ćhiba; o prevodurya avre sar RO thaj EN si automatika thaj naj verificime katar le nativne vorbitorya.
- **Zotero (5.1.0):** jekh buton „Zotero” (rezultaturya thaj biblioteka) ladel i lista sar RIS, savi Zotero importil (File → Import…). Sako kartela le rezultatosko si te les nevidzimo COinS metadata (`Z3988`), so o Zotero Connector te shaj te prindźarel o elementurya ki paġina. Lokalo, bi rețea. **Jekh direkto push ko jekh punime Zotero naj kerdo thaj na ka avel kerdo**: o lokalo konektori le Zotero-ko šunel pe `127.0.0.1:23119`, thaj o CSP la paġinako (`connect-src` limitime ko lista le API-hostengiri) mothol te phandel pe lestar; o lasimos le CSP vaś te lel localhost naj kerdo ando gindo (kerela maj slabo i politika vaś sako ko avel), thaj našti si probalime bi jekh zoralo Zotero. Ister o ladimos RIS vaj o Zotero Connector ki paġina le COinS markakiri.
- **Bi love PDF-urya masovo (5.1.0):** o buton „Free PDFs (Unpaywall)” rodel, pala cerimos, ji ko 25 filtrime rezultaturya save si DOI numa bi PDF (3 cerimata ando jekh vrema) thaj ćhivel numa jekh zoralo `url_for_pdf` katar Unpaywall. Kava bićhalel e DOI-ya ko `api.unpaywall.org` (si ando lista le hostengiri opral); ništo na bićhalela te na pelas o buton.

## Neve funkcie (4.1.0)

- **Sortirimos pala relevanca** le filtrime rezultaturengo ando prozoro le rezultaturengo: lokalo rodimos (BM25, tolerancia vaś o greșeli, o diakritike naj dikhle) pe o titluri thaj abstrakturya save si ladine; o purano literalo potrivimos ristil. Naj kerel rețeaosko cerimata.
- **„Mi biblioteka”**: butoanurya vaś ćhivimos/scoatimos pe sako kartela; jekh prozoro le rodimosa ande i biblioteka, eksporto BibTeX / RIS / CSV thaj duvar-gradosko scoatimos. Maxim 500 pisimata, ćhivde numa ando kava brauzero.
- Kopia backup `.fff.json` (o kolektivo modulo „fff-kit”, lokalo, bi rețea): putrel katar o dialogo save avel kana klikines pe i versia ando pidi le paġinako (eksporto, eksporto kriptime le parolasa, importo le konfirmarimasa, scoatimos le datelengo la aplikaciako). I kopia ćhivel i biblioteka thaj i ćhib le interfaćakiri.
- O neve teksturya le bibliotekako si ande romanikano, englezikano, frenćikano, nemćikano, spanikano, portugalikano, italikano thaj ungrikano; **o prevodurya naj verificime katar le nativne vorbitorya.**

## Ghid le userosko

1. Putar i paġina thaj alos i ćhib le interfaćakiri ando opral ćoșo (RO, EN, FR, DE, ES, PT, IT, HU).
2. Alos jekh preset (sar misal „Student / Doktorand”) vaj putar „Aktivirime sursa” thaj markin le aver le sursen save kames.
3. Opcionalo, mikrisar pala KATEGORIA thaj ĆHIB.
4. Pisin o termeno ando ćhand le rodimaskoro thaj ćhin Enter vaj o buton „SEARCH”.
5. Ando prozoro le rezultaturengo hasnisar o filtrurya „Le PDF” / „Le DOI”; phandel le „Phandel” vaj le tasta Escape.
6. Vaś jekh prindźardo artikulo, ćhiv o DOI vaj o URL ando ćhand „DOI / URL” thaj ćhin „Open Access” (vaj „Unpaywall”).
7. Vaś CORE thaj Semantic Scholar shaj ćhives o API-kluć thaj ćhines „Ćhiv” (o kluća si opcionale).

## Privatnost thaj rețea

- Lokalo: i ćhib le interfaćakiri si ćhivdi ando `localStorage` (`academisearch.lang`); i personalo biblioteka ando `localStorage` (`academisearch.library`, maxim 500 pisimata, na prasarel katar o brauzero); o API-kluća save ćhivne si ćhivde ando `sessionStorage` thaj našen kana phandel pe o tab. I aplikacia na hasnil cookies.
- Rețea: i aplikacia NAJ offline. Le sako rodimasa, o rodino termeno bićhalel pe ko aktivne eksterne servicii, direkto katar o brauzero: OpenAlex, CrossRef, CORE, Semantic Scholar, arXiv, Europe PMC (ebi.ac.uk), DOAJ, Zenodo, Open Library, Internet Archive, Project Gutenberg (gutendex.com). Le „Open Access” / „Unpaywall” si kontaktime CrossRef, Unpaywall thaj OpenAIRE.
- CORS proxy (opt-in, anda predefinirimos astarde): arXiv thaj Semantic Scholar si pućhle direkto. Numa te markines eksplicito „Ćhiv o publiko proxy allorigins.win” (paše le ćhandurya le API-klućengere; valido vaś o vrema le tabosko) thaj o brauzero astarel o direkto cerimos (CORS), kova cerimos si bićhaldo palpale prit `api.allorigins.win`, savo dićhel o URL le pućhimasko (o rodino termeno). O API-kluća ni jekhvar na prasaren prit o proxy.
- O cerimata ko Unpaywall ćhiven i kontaktosko adresa le operatorosko (`academisearch@alexio.tf`). OpenAlex ćhivdya ando Februaro 2026 o „polite pool”-ipe le bi love API-klućenca thaj na dićhel `mailto`: o bazika pućhimata kerel bi kluć, thaj shaj ćhives o teo opcionalo kluć katar o pidi le paġinako (ćhivdo numa ando kava brauzero).
- O portalurya le direkto linkosa si kontaktime numa te putres o link.
- Fonturya/CDN: verificime ando audito (2026-10-10): naj skripturya, fonturya vaj stilurya ladine katar jekh CDN; o fonturya si ando intern, thaj i CSP politika la paġinako (`connect-src`; `script-src` le hashosa, bi `unsafe-inline`) limitil o cerimata ko hostura opral.

## Punimos lokalo / offline

Ladel o `index.html` thaj putar les ando brauzero. O interfaća incarkil lokalo, numa o rodimos trebul internet konekcia.

## Istoria / Changelog

### 5.1.1 — 2026-10-27
- Numa dokumentacia: o direkto push ko jekh punime Zotero si dokumentime sar na kerdo (o CSP mothol e phandlipe ko `127.0.0.1:23119` thaj naj lasimo). Naj prekeribe ando kodo.

### 5.1.0 — 2026-10-27
- Eksporto Zotero (RIS) thaj nevidzimo COinS metadata pe o kartele vaś o Zotero Connector.
- Buton „Free PDFs (Unpaywall)”: masivo rodimos (maxim 25, pala cerimos) vaś rezultaturya le DOI-sa thaj bi PDF.
- Dejá si taj katar 5.0.0 (i recenzia manglas len): deduplikarimos maśkar sursa pala DOI, buton Unpaywall pe sako kartela.
- Na kerdo: direkto push ko jekh punime Zotero (trebul probarimos le jekh zoralo Zotero).
- Nevo test: `tests/zotero-oa.test.mjs`.

### 5.0.0 — 2026-10-26

- **Cercetarimaske foldere** ando „Mi biblioteka”: kerel foldere (maxim 30), mutarel referințe maśkar lende, ćhivel jekh personalo notica pe sako; o neve ćhivimata džan ando aktivo folder. Eksporto le folderosko sar BibTeX/RIS/CSV vaj **Markdown** (le noticenca). Ćhivdo lokalo.
- **Deduplikarimos maśkar sursa**: i ista buti pherdi katar maj but API si sikadi jekhvar (pala DOI vaj, bi DOI, titlu + berś + o prvo autoro); o PDF/abstrakto/DOI save si nane si pherde katar o aver sursa, thaj i kartela sikavel kaj aver si arakhli.
- **Citacionosko rețea** (OpenAlex, pala cerimos): graf le referințengo thaj le butyengo save citin len, le listenca, o totalura thaj jekh klik ćhivimos ando biblioteka. I akoperirimos le OpenAlex-ki naj kompleta, thaj o interfaća phenel kava.

### 4.3.12 — 2026-10-23
- O kluća le stocarimaske akana si le prefikso la aplikaciako (`academisearch.lang`, `academisearch.library`); o datele save si (ćhib, ćhivdi biblioteka) si migrime automatiko ko startos, thaj o purane kopie `.fff.json` shaj si te importin pes.
- fff-kit 1.2.0: stocarimos bi prefikso reparime

### 4.3.10 — 2026-10-22
- fff-kit 1.1.4: ținte vaś o atingeripe thaj minimo mărimea le teksteskiri

### 4.3.9 — 2026-10-22
- Accesibilitate: sasto inele le fokusosko pe o ćhand le rodimaskoro thaj pe o ćhandurya DOI, API-kluć, biblioteka thaj intern rodimos (kontrasto minimo 3:1).

### 4.3.8 — 2026-10-22
- Ținte vaś o atingeripe: o buton „Mi biblioteka” andar o pidi akana si minimo 28 px baro (reparimos le specifičnosti CSS).

### 4.3.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracie, protekcia anti-clickjacking

### 4.3.6 — 2026-10-22
- Statuso pe sako sursa ando prozoro le rezultaturengo: sako API sursa sikavel OK, rate limit, timeout vaj blokime/CORS, thaj jekh dikhlo buton „Probalin pale le sursen save naśtisardine” le backoff-osa (2 s, 4 s…).
- Cache le sesionosko ando memoria le rezultaturengo pala sursa thaj pućhimos (maj tikno 429 greșeli ko pale rodimata).
- Mobilo: naj teksto tele 12 px thaj ținte vaś o atingeripe minimo 24 px (WCAG 2.5.8).

### 4.3.5 — 2026-10-22
- Reparimos le prevodosko: i deskriptia (thaj o anav) ando panelo la transparencako akana džan pala i ćhib le interfaćakiri.

### 4.3.4 — 2026-10-22
- O titlu la paġinako, o kontorlo „Rodel…” thaj o aria-label le rodimaskoro ando biblioteka akana džan pala i ćhib le interfaćakiri.

### 19 Oktombrie 2026 (v4.3.1–4.3.3)
- O deskriptie le 42 sursengere thaj o prozoro „Legale termenurya thaj GDPR” si prevodime ando sa o 8 ćhiba (o romanikano legalo teksto ristil o originalo; o prevodurya trebun legalo verificarimos).
- Reparime: o dialogo „Mi biblioteka” na sas les koloria le temakere (o teksto na šaj te si genino pe i kalo tema); akana hasnil o variabile le temakere.

### 18 Oktombrie 2026 (v4.2.0)
- Nevo: jekh link le inkaribaskoro `#q=<term>` (sar misal katar Nota Zero) save numa pherel angle o ćhand le rodimaskoro; o rodimos na astarel pe korkoro, thaj o fragmento si scoso katar i adresa palal o genimos.

### 18 Oktombrie 2026 (v4.1.1)
- Sursa save na ristin maj ćerveni/blokime: arXiv (bi CORS) golil automatiko ko arXiv preprinturya ande OpenAlex; CORE bi kluć golil ko OpenAIRE, pale ko OA repozitorie ande OpenAlex; Semantic Scholar probalil pale palal jekh 429 thaj pale golil ko OpenAlex; Gutenberg si les jekh timeout 8 s thaj jekh fallback ko kolekcia Gutenberg ando Archive.org.
- Sako sursa si les jekh timeout 30 s, thaj o motivo le greșeakoro avel sar tooltip pe o ćerveno ćipo.

### 14 Oktombrie 2026 (v4.1.0)
- Lokalo sortirimos pala relevanca ando prozoro le rezultaturengo (FFF.search).
- „Mi biblioteka” (o kluć `localStorage` `academisearch.library`) le rodimosa thaj eksporto BibTeX/RIS/CSV.
- Kopia backup `.fff.json` prit o kolektive moduli (core, label, bundle, search); i versia sikadi ando pidi la paġinako.
- Neve teste: `tests/fff-r8.test.mjs`.

### 12 Oktombrie 2026 (v4.0.4)
- 4.0.4 — 2026-10-12: i versia thaj i data le ultimo aktualizarimasko si sikade ande i aplikacia

### 11 Oktombrie 2026 (v4.0.3)
- Reparime o buton SEARCH save sas kurtime pe ekrane 360 px thaj bareste o cikne ținte vaś o atingeripe (butoanurya, filtrurya, kutiye).
- I tasta „/” mutarel o fokuso ko ćhand le rodimaskoro; o rodimata le akanutne sesionakere avlen sar sugestie (numa ando memoria, na ćhivde).

### 11 Oktombrie 2026 (v4.0.3)
- Siguranca: sa o 34 inline atributurya `on*` si inlocuime le jekh delegato dispečeroski (`data-act` + jekh dikhlo ascultătoro); i CSP politika akana hasnil `script-src` le hashosa, bi `'unsafe-inline'` vaś o skripturya.
- Eksporto BibTeX / RIS / CSV le filtrime rezultaturengo; mesajurya ande sa o 7 ćhiba.
- Verificarimos thaj ćhindo le ćhandosko DOI, jekh accesibilo mesaj le greșeakoro (`role="status"`).

### 11 Oktombrie 2026 (v4.0.1)
- Accesibilitate: o kuprinsos si phandlo ando <main>, o sursa akana si elementurya le valido rol `checkbox` (axe: 0 violacie).
- Avertismentos le copyright-esko ćhivdo ko sursa 101books.club thaj Scribd Downloader (deskriptia/tooltip), save mothol sasto kaj naj putherdo access sursa.
- I versia ando prozoro „Legale termenurya” thaj i data le aktualizarimasko: 4.0.1, 11 Oktombrie 2026.

## Licenca

MIT — dikh o file LICENSE

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato

AcademiSearch si jekh HTML meta-rodimaskoro instrumento ande jekh file pe 42 akademika sursa le putherdo accesosko (11 le API rezultaturenca ande sasto vrema, 31 sar portalurya le direkto linkosa), le interfaća ande 8 ćhiba. Naj offline: o rodimata džan direkto katar o brauzero ko API-urya le trito partiengere, thaj arXiv/Semantic Scholar shaj hasnin o CORS proxy allorigins.win numa te markines eksplicito jekh opt-in kutiya (anda predefinirimos astardi). Si ćhivde numa i ćhib le interfaćakiri (localStorage) thaj o opcionale API-kluća (sessionStorage). Licenca MIT. O filtrime rezultaturya shaj te si eksportime sar BibTeX, RIS vaj CSV (kerde lokalo).

Audito runda 2 (2026-10-11): o proxy allorigins.win ginjilo opt-in. Audito: 2026-10-10 — verificime o kodo (rețeaosko cerimata, escaping le API rezultaturengo, CORS proxy: o API-kluća si bićhalde numa ando direkto header, ni jekhvar prit o proxy), i accesibilitate (axe) thaj i buti (offline rodimos: o greșeale le sursengere si rezolvime). O numero „42 sursa” si ek: 11 API + 31 portalurya.
