# Jurnal de modificări — AcademiSearch

Format: [SemVer](https://semver.org/lang/ro/) (MAJOR.MINOR.PATCH). Istoricul complet al versiunilor anterioare este în secțiunea „Istoric / Changelog” din [README.ro.md](README.ro.md).

## 5.4.2 — 2026-12-27

- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 5.4.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 5.4.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- Hash de integritate corectat pe eticheta `<html>`.

## 5.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 5.3.3 — 2026-11-19

- În franceză și spaniolă la 320 px, eticheta «ⓘ Les clés sont optionnelles mais recommandées» / «ⓘ Las claves son opcionales pero recomendadas» trece pe mai multe rânduri în loc să împingă pagina în derulare orizontală (constatat de bateria adversarială din 19 noiembrie 2026, verificat înainte/după)

## 5.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 5.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 5.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 5.2.14 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 5.2.9 — 2026-11-08

- Filtrul «Cu PDF» devine «Cu PDF (link direct)» în toate cele 8 limbi, ca să nu sugereze că PDF înseamnă acces deschis.

## 5.2.6 — 2026-11-03

Etapa 4: lanțul de surse (nota CSL și adnotarea VERIGA se păstrează în referință) și Laboratorul de reproducere (afirmație + CSV atașat, plic claim/repro)

## 5.2.5 — 2026-11-03

Accesibilitate: meniul „Trimite către…” / „Primește…” stă într-un reper ARIA (regula axe «region»); secțiunea seifului folosește h2. Cod comun din hub.

## 5.2.4 — 2026-11-03

Plic FFF (.fff.json) v1: butonul „Trimite către…” (aplicații, fișier, clipboard, cod QR, alte file) și „Primește…” pentru biblioteca de citări (citation/csl); înlocuiește vechiul „Trimite la…”. Cod comun din hub: tools/fff-envelope.js.

## 5.2.2 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 5.2.2 — 2026-11-02

### Surse actualizate (runda 2, verificat la 2026-11-02)
- Cheie OpenAlex opțională (buton în subsol, 8 limbi): `api_key` se adaugă interogărilor OpenAlex; fără cheie, interogările de bază merg ca înainte. README-urile nu mai prezintă `mailto` ca „polite pool”.
- Textul juridic (8 limbi): OpenAlex a înlocuit în februarie 2026 „polite pool” cu chei API gratuite și ignoră parametrul `mailto` (help.openalex.org/api/deprecations); API-ul vechi de căutare OpenAIRE era programat spre retragere la 31 mai 2026 (graph.openaire.eu). Logica de căutare nu s-a modificat.

## 5.2.1 — 2026-11-02

Actualizare surse (verificate pe web la 2026-11-02):

- EThOS (British Library): nu mai este marcat „indisponibil”; serviciul a fost repus în funcțiune pe o platformă nouă (8 iulie 2026) — metadate pentru 650.000+ teze britanice, text integral prin depozitele universităților. Linkul trimite acum la ethos.bl.uk (în loc de Discovery Edinburgh); descrierea e actualizată în toate cele 8 limbi (sursă: bl.uk/collection/ethos).
- CORE: „200M+” → „450M+” lucrări (CORE declară peste 452 M; sursă: core.ac.uk/services/api).
- Project Gutenberg: „70.000+” → „79.000+” cărți (gutenberg.org indică 79.692).
- Neschimbat, dar de reținut: OpenAlex cere acum cheie API (parametrul mailto e ignorat), iar API-ul vechi de căutare OpenAIRE a fost programat să fie retras la 31 mai 2026; logica aplicației nu a fost modificată.

## 5.2.0 — 2026-11-01

- Corectat: adaptorul «Trimite la…» nu mai aruncă eroare când kitul FFF lipsește (gardian pe fiecare bloc; găsit de testul «fără kit» din CI).

Nou: «Trimite la…» (fff-kit, modulul FFF.bridge) — după orice export de fișier (GPX, ICS, CSV, Markdown) apare butonul «Trimite la…» către aplicațiile compatibile, iar importul de fișiere al aplicației primește plicuri .fff.json trimise de ele, cu confirmare înainte de import. Fără rețea, fără telemetrie.

## 5.1.2 — 2026-10-31

Doar interfață (accesibilitate pe telefon, 360×740): casetele de bifare mai mici de 24 px → 24 px (WCAG 2.5.8). Fără alte schimbări de comportament.

## 5.1.1 — 2026-10-27

Anterior: v5.1.0. Doar documentație; logica aplicației nu s-a schimbat.

- „Trimiterea directă către Zotero” era marcată „planificat”. Se documentează acum ca **neimplementată și neplanificată**: conectorul local Zotero (`127.0.0.1:23119`) este interzis de CSP (`connect-src` limitat la gazdele API); CSP nu a fost relaxat. Alternativele existente: descărcarea RIS și metadatele COinS pentru Zotero Connector.
- Nu mai rămâne nimic „planificat” care să se poată implementa onest în această aplicație (BibTeX există deja în biblioteca locală; deduplicarea după DOI și Unpaywall pe card, din 5.0.0).

## 5.1.0 — 2026-10-27

### Adăugat
- Export Zotero (RIS) din rezultate și din biblioteca locală; metadate COinS (`Z3988`) invizibile pe cardurile de rezultate, recunoscute de Zotero Connector.
- Buton „PDF-uri libere (Unpaywall)”: căutare în bloc, la cerere, pentru maximum 25 de rezultate filtrate cu DOI și fără PDF; se păstrează doar `url_for_pdf` real (http/https).
- Chei de interfață noi în toate cele 8 limbi (traducerile fr/it/es/pt/de/hu sunt automate, neverificate de vorbitori nativi).
- Test nou `tests/zotero-oa.test.mjs`.

### Nu s-a implementat
- Trimiterea directă către un Zotero pornit (conector local): necesită testare cu un Zotero real; documentat ca „planificat”.

### Observație
- Deduplicarea după DOI și butonul Unpaywall pe card existau deja din 5.0.0.

## 5.0.0 — 2026-10-26

Versiunea anterioară; vezi README.ro.md.
