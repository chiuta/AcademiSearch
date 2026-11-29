# AcademiSearch

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md)

**Versiune:** 5.4.0 · **Ultima actualizare:** 2026-11-29

**Stare:** stabil · **Offline:** cere internet pentru căutare (API-urile surselor)

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Motor de căutare academic unificat, într-un singur fișier HTML: 42 de surse open-access, 8 limbi de interfață.

**Live:** https://chiuta.github.io/AcademiSearch/

![Captura de ecran](screenshot.ro.png)

## Ce este

AcademiSearch este o aplicație dintr-un singur fișier `index.html` care interoghează simultan mai multe surse academice (articole, preprinturi, cărți, teze, date de cercetare) și afișează rezultatele într-o fereastră comună. Pentru o parte din surse rezultatele sunt aduse direct prin API; pentru restul aplicația oferă link direct către pagina de căutare a portalului respectiv. Conform textului din aplicație, sunt 42 de surse: 11 cu rezultate live prin API și 31 de portaluri cu link direct.

## Funcții

- Interfață în 8 limbi: română, engleză, franceză, germană, spaniolă, portugheză, italiană, maghiară (butoane RO / EN / FR / DE / ES / PT / IT / HU).
- Presetări de căutare: „Toate sursele", „Student / Doctorand", „Cercetător / Cadru didactic", „Cărți & Manuale", „Surse Românești", „Limbi Romanice".
- Panou „Surse activate" cu bifarea individuală a surselor.
- Filtre după categorie (Articole, Preprint, Cărți, Teze, Date) și după limbă (EN, RO, FR, DE, ES, PT, IT).
- Rezultate cu filtre „Cu PDF (link direct)" și „Cu DOI" și încărcare progresivă a rezultatelor.
- Câmp „DOI / URL" cu butoanele „Acces Liber" și „Unpaywall": aplicația caută o versiune open-access prin CrossRef (dacă lipsește DOI-ul), Unpaywall, OpenAIRE și căutare după titlu în Unpaywall.
- Câmpuri opționale pentru cheie API CORE și cheie API Semantic Scholar.
- Export al rezultatelor filtrate în BibTeX, RIS sau CSV (fișier generat local în browser, fără cereri de rețea). Lista de autori se exportă așa cum o returnează sursa (unele surse trunchiază lista), iar câmpurile CSV care încep cu `=`, `+`, `-` sau `@` sunt neutralizate.
- Câmpul „DOI / URL" curăță prefixele (`doi:`, `https://doi.org/`) și afișează un mesaj clar când formatul DOI este nevalid.
- Tasta `/` mută focusul în câmpul de căutare; căutările din sesiunea curentă sunt sugerate (nu se salvează nimic).
- Fereastră „Termeni legali & GDPR", afișată în limba interfeței: textul în română este cel original; traducerile în celelalte 7 limbi (11 secțiuni) sunt automate, nu adaugă clauze și **necesită revizuire de către un specialist juridic**.
- Descrierile celor 42 de surse (chip-uri, indicii, titluri de secțiune și carduri de portal) sunt disponibile în toate cele 8 limbi; traducerile în afară de RO și EN sunt automate și neverificate de vorbitori nativi.
- **Zotero (5.1.0):** butonul „Zotero” (rezultate și bibliotecă) descarcă lista în format RIS, pe care Zotero îl importă (Fișier → Import…). Fiecare card de rezultat poartă și metadate COinS invizibile (`Z3988`), astfel încât Zotero Connector poate recunoaște elementele din pagină. Local, fără rețea. **Trimiterea directă către un Zotero pornit nu este implementată și nu va fi**: conectorul local Zotero ascultă pe `127.0.0.1:23119`, iar politica CSP a paginii (`connect-src` limitat la gazdele API listate) interzice conectarea la el; relaxarea CSP pentru localhost a fost refuzată intenționat (ar slăbi politica pentru toți vizitatorii și nu poate fi testată fără un Zotero real). Folosește descărcarea RIS sau Zotero Connector pe pagina cu metadate COinS.
- **PDF-uri libere în bloc (5.1.0):** butonul „PDF-uri libere (Unpaywall)” caută, la cerere, până la 25 de rezultate filtrate care au DOI dar nu au PDF (3 cereri simultan) și atașează doar un `url_for_pdf` real din Unpaywall. Se trimit acele DOI-uri către `api.unpaywall.org` (deja în lista de gazde de mai sus); nu se trimite nimic dacă nu apeși butonul.

## Funcții noi (4.1.0)

- **Ordonare după relevanță** a rezultatelor filtrate din fereastra de rezultate: căutare locală (BM25, toleranță la greșeli de scriere, diacritice ignorate) peste titlurile și rezumatele deja aduse; potrivirea literală veche rămâne. Nu face nicio cerere de rețea.
- **„Biblioteca mea”**: butoane de salvare/eliminare pe fiecare card; fereastră cu căutare în bibliotecă, export BibTeX / RIS / CSV și ștergere în doi pași. Maximum 500 de înregistrări, păstrate numai în acest browser.
- Copie de siguranță `.fff.json` (modul comun „fff-kit”, local, fără rețea): se deschide din dialogul care apare la clic pe versiunea din subsol (export, export criptat cu parolă, import cu confirmare, ștergerea datelor aplicației). Copia include biblioteca și limba interfeței.
- Textele noi ale bibliotecii sunt în română, engleză, franceză, germană, spaniolă, portugheză, italiană și maghiară; **traducerile nu au fost verificate de vorbitori nativi.**

## Manual de utilizare

1. Deschideți pagina și alegeți limba interfeței din colțul de sus (RO, EN, FR, DE, ES, PT, IT, HU).
2. Alegeți o presetare (de exemplu „Student / Doctorand") sau deschideți „Surse activate" și bifați manual sursele dorite.
3. Opțional, restrângeți după CATEGORIE și LIMBĂ.
4. Scrieți termenul în câmpul de căutare și apăsați Enter sau butonul „CAUTĂ".
5. În fereastra de rezultate folosiți filtrele „Cu PDF (link direct)" / „Cu DOI"; închideți cu „Închide" sau tasta Escape.
6. Pentru un articol cunoscut, lipiți DOI-ul sau URL-ul în câmpul „DOI / URL" și apăsați „Acces Liber" (sau „Unpaywall").
7. Pentru CORE și Semantic Scholar puteți introduce cheia API și apăsați „Salvează" (cheile sunt opționale).

## Confidențialitate și rețea

- Local: limba interfeței se păstrează în `localStorage` (`academisearch.lang`); biblioteca personală, în `localStorage` (`academisearch.library`, maximum 500 de înregistrări, nu părăsește browserul); cheile API introduse se păstrează în `sessionStorage` și dispar la închiderea filei. Aplicația nu folosește cookie-uri.
- Rețea: aplicația NU este offline. La fiecare căutare, termenul căutat este trimis către serviciile externe active, direct din browser: OpenAlex, CrossRef, CORE, Semantic Scholar, arXiv, Europe PMC (ebi.ac.uk), DOAJ, Zenodo, Open Library, Internet Archive, Project Gutenberg (gutendex.com). La „Acces Liber" / „Unpaywall" sunt contactate CrossRef, Unpaywall și OpenAIRE.
- Proxy CORS (opt-in, dezactivat implicit): arXiv și Semantic Scholar sunt interogate direct. Numai dacă bifați explicit „Permit proxy-ul public allorigins.win" (lângă câmpurile pentru chei API; valabil pe durata filei) și browserul blochează cererea directă (CORS), cererea respectivă este retrimisă prin `api.allorigins.win`, care poate vedea URL-ul interogării (termenul căutat). Cheile API nu trec niciodată prin proxy.
- Cererile către Unpaywall includ adresa de contact a operatorului (`academisearch@alexio.tf`). OpenAlex a înlocuit în februarie 2026 „polite pool” cu chei API gratuite și ignoră `mailto`: interogările de bază merg fără cheie, iar din subsol poți adăuga o cheie proprie, opțională (rămâne doar în acest browser).
- Portalurile cu link direct sunt contactate doar dacă deschideți linkul.
- Fonturi/CDN: verificat la audit (2026-10-10): nu există scripturi, fonturi sau stiluri încărcate de la CDN; fonturile sunt integrate, iar politica CSP din pagină (`connect-src`; `script-src` cu hash, fără `unsafe-inline`) limitează cererile la gazdele de mai sus.

## Rulare locală / offline

Descărcați `index.html` și deschideți-l în browser. Interfața pornește local, dar căutarea necesită conexiune la internet.

## Istoric / Changelog

### 5.1.1 — 2026-10-27
- Doar documentație: trimiterea directă către un Zotero pornit este documentată ca neimplementată (CSP interzice conectarea la `127.0.0.1:23119`, iar CSP nu a fost relaxat). Fără modificări de cod.

### 5.1.0 — 2026-10-27
- Export Zotero (RIS) și metadate COinS invizibile pe carduri, pentru Zotero Connector.
- Buton „PDF-uri libere (Unpaywall)”: căutare în bloc (max. 25, la cerere) pentru rezultatele cu DOI și fără PDF.
- Existente deja din 5.0.0 (cerute în recenzie): deduplicare între surse după DOI, buton Unpaywall pe fiecare card.
- Nefăcut: trimitere directă către un Zotero pornit (necesită test cu un Zotero real).
- Test nou: `tests/zotero-oa.test.mjs`.

### 5.0.0 — 2026-10-26

- **Dosare de cercetare** în Biblioteca mea: creezi dosare (max. 30), muți referințele între ele, adaugi o notă personală pe fiecare, iar salvările noi merg în dosarul ales. Exporți un dosar ca BibTeX/RIS/CSV sau ca **Markdown** (`.md`, cu notele). Totul rămâne local (`academisearch.folders`).
- **Deduplicare între surse**: aceeași lucrare găsită de mai multe API-uri apare o singură dată (după DOI sau, fără DOI, după titlu + an + primul autor); PDF-ul, rezumatul și DOI-ul lipsă se completează din celelalte surse, iar cardul arată „Găsit și în: …”.
- **Rețea de citări** (OpenAlex, doar la cerere, cu butonul de pe card sau din bibliotecă): graf cu referințele și lucrările care citează, cu liste, totaluri și „Salvează” direct în bibliotecă. Acoperirea OpenAlex e incompletă; interfața o spune.

### 4.3.12 — 2026-10-23
- Cheile de stocare au acum prefixul aplicației (`academisearch.lang`, `academisearch.library`); datele existente (limba, biblioteca salvată) se migrează automat la pornire, iar copiile vechi `.fff.json` se pot importa în continuare.
- fff-kit 1.2.0: stocare fără prefix remediată

### 4.3.10 — 2026-10-22
- fff-kit 1.1.4: ținte tactile și text minim

### 4.3.9 — 2026-10-22
- Accesibilitate: inel de focalizare clar la câmpul principal de căutare și la câmpurile DOI, cheie API, bibliotecă și căutare internă (contrast de cel puțin 3:1).

### 4.3.8 — 2026-10-22
- Ținte tactile: butonul „Biblioteca mea” din subsol are acum minimum 28 px înălțime (corecție de specificitate CSS).

### 4.3.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterații, protecție anti-clickjacking

### 4.3.6 — 2026-10-22
- Stare per sursă în fereastra de rezultate: fiecare sursă API arată OK, limită de rată, timp expirat sau blocat/CORS, plus butonul vizibil „Reîncearcă sursele eșuate” cu backoff (2 s, 4 s…).
- Cache de sesiune în memorie pentru rezultate (pe sursă și interogare): mai puține erori 429 la căutări repetate.
- Mobil: niciun text sub 12 px și ținte tactile de cel puțin 24 px (WCAG 2.5.8).

### 4.3.5 — 2026-10-22
- Fix de traducere: descrierea (și numele) din panoul de transparență urmează acum limba interfeței.

### 4.3.4 — 2026-10-22
- Titlul paginii, contorul „Se caută…” și aria-label-ul căutării în bibliotecă urmează acum limba interfeței.

### 19 octombrie 2026 (v4.3.1–4.3.3)
- Descrierile celor 42 de surse și fereastra „Termeni legali & GDPR" sunt traduse în toate cele 8 limbi (textul juridic în română rămâne cel original; traducerile necesită revizuire juridică).
- Corectat: dialogul „Biblioteca mea” nu avea culorile temei (text ilizibil pe tema întunecată); folosește acum variabilele temei.

### 18 octombrie 2026 (v4.2.0)
- Nou: legătură de intrare `#q=<termen>` (ex. din Nota Zero) care doar precompletează câmpul de căutare; căutarea nu pornește singură, iar fragmentul se șterge din adresă după citire.

### 18 octombrie 2026 (v4.1.1)
- Surse care nu mai rămân roșii/blocate: arXiv (fără CORS) trece automat pe preprinturile arXiv din OpenAlex; CORE fără cheie trece pe OpenAIRE, apoi pe repozitorii OA din OpenAlex; Semantic Scholar reîncearcă după 429 și apoi trece pe OpenAlex; Gutenberg are timeout 8 s și fallback pe colecția Gutenberg din Archive.org.
- Fiecare sursă are timeout de 30 s, iar motivul erorii apare ca tooltip pe chip-ul roșu.

### 14 octombrie 2026 (v4.1.0)
- Ordonare locală după relevanță în fereastra de rezultate (FFF.search).
- „Biblioteca mea” (cheia `localStorage` `academisearch.library`) cu căutare și export BibTeX/RIS/CSV.
- Copie de siguranță `.fff.json` prin modulele comune (core, label, bundle, search); versiunea afișată în subsol.
- Teste noi: `tests/fff-r8.test.mjs`.

### 12 octombrie 2026 (v4.0.4)
- 4.0.4 — 2026-10-12: versiunea și data ultimei actualizări sunt afișate în aplicație

### 11 octombrie 2026 (v4.0.3)
- Corectat butonul CAUTĂ tăiat pe ecrane de 360 px și mărite țintele tactile mici (butoane, filtre, casete).
- Tasta „/” mută focusul în câmpul de căutare; căutările din sesiunea curentă apar ca sugestii (doar în memorie, nu se salvează).

### 11 octombrie 2026 (v4.0.3)
- Securitate: toate cele 34 de atribute `on*` inline au fost înlocuite cu un dispatcher delegat (`data-act` + un singur listener); politica CSP folosește acum `script-src` cu hash, fără `'unsafe-inline'` pentru scripturi.
- Export BibTeX / RIS / CSV al rezultatelor filtrate; mesaje în toate cele 7 limbi.
- Validare și curățare a câmpului DOI, cu mesaj de eroare accesibil (`role="status"`).

### 11 octombrie 2026 (v4.0.1)
- Accesibilitate: conținutul este încadrat în <main>, sursele sunt acum elemente cu rol `checkbox` valid (axe: 0 violări).
- Avertisment de drepturi de autor adăugat la sursele 101books.club și Scribd Downloader (descriere/tooltip), clarificând că nu sunt surse open-access.
- Versiunea din fereastra „Termeni legali” și data actualizării: 4.0.1, 11 octombrie 2026.

## Licență

MIT — vezi fișierul LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță, contact: alexio@trom.tf

## Rezumat

AcademiSearch este un instrument de meta-căutare într-un singur fișier HTML peste 42 de surse academice cu acces deschis (11 cu rezultate API în direct, 31 ca portaluri cu link direct), cu interfață în 8 limbi. Nu este offline: căutările pleacă direct din browser către API-uri terțe, iar arXiv/Semantic Scholar pot folosi proxy-ul CORS allorigins.win doar dacă bifezi explicit o casetă opt-in (dezactivată implicit). Se stochează doar limba interfeței (localStorage) și cheile API opționale (sessionStorage). Licență MIT. Rezultatele filtrate pot fi exportate ca BibTeX, RIS sau CSV (generate local).

Audit rundă 2 (2026-10-11): proxy-ul allorigins.win a devenit opt-in. Audit: 2026-10-10 — verificat codul (cereri de rețea, escapare rezultate API, proxy CORS: cheile API se trimit doar în antet direct, niciodată prin proxy), accesibilitate (axe) și funcționarea (căutare offline: erori de sursă gestionate). Numărul „42 de surse” corespunde: 11 API + 31 portaluri.

## Export CSL JSON și deduplicarea bibliotecii (5.4.0)

- **Export CSL JSON** (rezultate și bibliotecă): butoanele „CSL JSON” descarcă un fișier `.json` (`application/vnd.citationstyles.csl+json`) pe care îl citesc Zotero, Pandoc și Citation.js. Autorii scriși „Familie, Prenume” devin `family`/`given`; restul rămân `literal` (aplicația nu ghicește). Tipul urmează categoria sursei (articole, preprinturi, cărți, teze, date); DOI-ul e normalizat. Local, fără cereri de rețea.
- **Deduplicarea bibliotecii:** aceeași lucrare se recunoaște după DOI normalizat sau, când o parte nu are DOI, după titlul normalizat (fără diacritice, majuscule și punctuație; orice literă Unicode) cu an și autor compatibile. Salvarea sau importul unei referințe deja existente (chiar sub altă cheie) nu mai creează o a doua copie, iar butonul nou „Curăță dublurile” unește dublurile existente (se completează câmpurile lipsă, notele se alătură). Deduplicarea între surse din timpul căutării (5.0.0) rămâne neschimbată.
- Teste pe **date sintetice**: `tests/csl-dedup.test.mjs`. Textele noi în fr/de/es/pt/it/hu sunt traduceri asistate de AI.
