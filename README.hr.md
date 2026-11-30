# AcademiSearch

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 5.3.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilna · **Offline:** za pretraživanje je potreban internet (API-ji izvora)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jedinstvena akademska tražilica u jednoj HTML datoteci: 42 izvora otvorenog pristupa, 8 jezika sučelja.

**Aplikacija uživo:** https://chiuta.github.io/AcademiSearch/

![Snimka zaslona](screenshot.en.png)

## Što je to

AcademiSearch je aplikacija u jednoj datoteci `index.html` koja istodobno upituje više akademskih izvora (članci, preprinti, knjige, disertacije, istraživački podaci) i prikazuje rezultate u zajedničkom prozoru. Za neke izvore rezultati se dohvaćaju izravno putem API-ja; za ostale aplikacija nudi izravnu poveznicu na stranicu pretraživanja tog portala. Prema tekstu u aplikaciji, izvora je 42: 11 s rezultatima uživo putem API-ja i 31 portal s izravnom poveznicom.

## Značajke

- Sučelje na 8 jezika: rumunjskom, engleskom, francuskom, njemačkom, španjolskom, portugalskom, talijanskom, mađarskom (gumbi RO / EN / FR / DE / ES / PT / IT / HU).
- Unaprijed postavljene pretrage: „Svi izvori“, „Student / Doktorand“, „Istraživač / Nastavno osoblje“, „Knjige i udžbenici“, „Rumunjski izvori“, „Romanski jezici“.
- Ploča „Uključeni izvori“ s pojedinačnim označavanjem izvora.
- Filtri po kategoriji (Članci, Preprint, Knjige, Disertacije, Podaci) i po jeziku (EN, RO, FR, DE, ES, PT, IT).
- Rezultati s filtrima „S PDF-om“ i „S DOI-jem“ te postupnim učitavanjem rezultata.
- Polje „DOI / URL“ s gumbima „Open Access“ i „Unpaywall“: aplikacija traži verziju otvorenog pristupa putem CrossRefa (ako DOI nedostaje), Unpaywalla, OpenAIRE-a i pretraživanja po naslovu u Unpaywallu.
- Neobavezna polja za CORE API ključ i Semantic Scholar API ključ.
- Izvoz filtriranih rezultata u BibTeX, RIS ili CSV (datoteka se generira lokalno u pregledniku, bez mrežnih zahtjeva). Popis autora izvozi se onako kako ga izvor vrati (neki izvori popis skraćuju), a CSV polja koja počinju znakovima `=`, `+`, `-` ili `@` neutraliziraju se.
- Polje „DOI / URL“ čisti prefikse (`doi:`, `https://doi.org/`) i prikazuje jasnu poruku kada je format DOI-ja nevažeći.
- Tipka `/` prebacuje fokus na polje za pretraživanje; predlažu se pretrage iz trenutačne sesije (ništa se ne sprema).
- Prozor „Pravni uvjeti i GDPR“, prikazan na jeziku sučelja: rumunjski tekst je izvornik; prijevodi na ostalih 7 jezika (11 odjeljaka) automatski su, ne dodaju nikakve odredbe i **potrebno ih je pregledati pravnom stručnjaku**.
- Opisi 42 izvora (čipovi, opisi alata, naslovi odjeljaka i kartice portala) dostupni su na svih 8 jezika; prijevodi osim RO i EN automatski su i nisu ih provjerili izvorni govornici.
- **Zotero (5.1.0):** gumb „Zotero“ (rezultati i knjižnica) preuzima popis kao RIS, koji Zotero uvozi (File → Import…). Svaka kartica rezultata nosi i nevidljive COinS metapodatke (`Z3988`) kako bi Zotero Connector mogao prepoznati stavke na stranici. Lokalno, bez mreže. **Izravno slanje u pokrenuti Zotero nije implementirano i neće biti**: lokalni konektor Zotera sluša na `127.0.0.1:23119`, a CSP stranice (`connect-src` ograničen na navedene API hostove) zabranjuje povezivanje s njim; ublažavanje CSP-a radi dopuštanja localhosta namjerno nije učinjeno (oslabilo bi politiku za sve posjetitelje i ne bi se moglo testirati bez pravog Zotera). Koristite preuzimanje RIS-a ili Zotero Connector na stranici označenoj COinS-om.
- **Besplatni PDF-ovi skupno (5.1.0):** gumb „Free PDFs (Unpaywall)“ na zahtjev traži do 25 filtriranih rezultata koji imaju DOI, ali nemaju PDF (3 zahtjeva istodobno) i prilaže samo pravi `url_for_pdf` iz Unpaywalla. Time se ti DOI-ji šalju na `api.unpaywall.org` (već na gornjem popisu hostova); ništa se ne šalje dok ne pritisnete gumb.

## Nove značajke (4.1.0)

- **Sortiranje po relevantnosti** filtriranih rezultata u prozoru rezultata: lokalno pretraživanje (BM25, tolerancija tipfelera, dijakritici se zanemaruju) po već dohvaćenim naslovima i sažecima; staro doslovno podudaranje ostaje. Ne šalje mrežne zahtjeve.
- **„Moja knjižnica“**: gumbi za spremanje/uklanjanje na svakoj kartici; prozor s pretraživanjem knjižnice, izvozom u BibTeX / RIS / CSV i brisanjem u dva koraka. Najviše 500 zapisa, pohranjenih samo u ovom pregledniku.
- Sigurnosna kopija `.fff.json` (zajednički modul „fff-kit“, lokalno, bez mreže): otvara se iz dijaloga koji se pojavi kad kliknete na verziju u podnožju (izvoz, izvoz šifriran lozinkom, uvoz uz potvrdu, brisanje podataka aplikacije). Kopija uključuje knjižnicu i jezik sučelja.
- Novi tekstovi knjižnice dostupni su na rumunjskom, engleskom, francuskom, njemačkom, španjolskom, portugalskom, talijanskom i mađarskom; **prijevode nisu provjerili izvorni govornici.**

## Korisnički vodič

1. Otvorite stranicu i odaberite jezik sučelja u gornjem kutu (RO, EN, FR, DE, ES, PT, IT, HU).
2. Odaberite unaprijed postavljenu pretragu (na primjer „Student / Doktorand“) ili otvorite „Uključeni izvori“ i ručno označite željene izvore.
3. Po želji suzite pretragu po KATEGORIJI i JEZIKU.
4. Upišite pojam u polje za pretraživanje i pritisnite Enter ili gumb „TRAŽI“.
5. U prozoru rezultata koristite filtre „S PDF-om“ / „S DOI-jem“; zatvorite gumbom „Zatvori“ ili tipkom Escape.
6. Za poznati članak zalijepite DOI ili URL u polje „DOI / URL“ i pritisnite „Open Access“ (ili „Unpaywall“).
7. Za CORE i Semantic Scholar možete unijeti API ključ i pritisnuti „Spremi“ (ključevi su neobavezni).

## Privatnost i mreža

- Lokalno: jezik sučelja čuva se u `localStorage` (`academisearch.lang`); osobna knjižnica u `localStorage` (`academisearch.library`, najviše 500 zapisa, ne napušta preglednik); uneseni API ključevi čuvaju se u `sessionStorage` i nestaju kad se kartica zatvori. Aplikacija ne koristi kolačiće.
- Mreža: aplikacija NIJE offline. Pri svakom pretraživanju traženi se pojam šalje aktivnim vanjskim servisima, izravno iz preglednika: OpenAlex, CrossRef, CORE, Semantic Scholar, arXiv, Europe PMC (ebi.ac.uk), DOAJ, Zenodo, Open Library, Internet Archive, Project Gutenberg (gutendex.com). Uz „Open Access“ / „Unpaywall“ kontaktiraju se CrossRef, Unpaywall i OpenAIRE.
- CORS proxy (po izboru, prema zadanim postavkama isključen): arXiv i Semantic Scholar upituju se izravno. Samo ako izričito označite „Allow the public proxy allorigins.win“ (pored polja za API ključeve; vrijedi dok je kartica otvorena) i preglednik blokira izravan zahtjev (CORS), taj se zahtjev ponovno šalje preko `api.allorigins.win`, koji može vidjeti URL upita (traženi pojam). API ključevi nikada ne prolaze kroz proxy.
- Zahtjevi prema Unpaywallu uključuju kontaktnu adresu operatera (`academisearch@alexio.tf`). OpenAlex je u veljači 2026. zamijenio svoj „polite pool“ besplatnim API ključevima i zanemaruje `mailto`: osnovni upiti rade bez ključa, a vlastiti neobavezni ključ možete dodati iz podnožja (čuva se samo u ovom pregledniku).
- Portali s izravnom poveznicom kontaktiraju se samo ako otvorite poveznicu.
- Fontovi/CDN: provjereno pri reviziji (2026-10-10): nema skripti, fontova ni stilova učitanih s CDN-a; fontovi su ugrađeni, a CSP politika stranice (`connect-src`; `script-src` s hashom, bez `unsafe-inline`) ograničava zahtjeve na gore navedene hostove.

## Lokalno pokretanje / offline

Preuzmite `index.html` i otvorite ga u pregledniku. Sučelje se pokreće lokalno, ali za pretraživanje je potrebna internetska veza.

## Povijest / Dnevnik promjena

### 5.1.1 — 2026-10-27
- Samo dokumentacija: izravno slanje u pokrenuti Zotero dokumentirano je kao neimplementirano (CSP zabranjuje povezivanje na `127.0.0.1:23119` i nije ublažen). Bez izmjene koda.

### 5.1.0 — 2026-10-27
- Zotero izvoz (RIS) i nevidljivi COinS metapodaci na karticama za Zotero Connector.
- Gumb „Free PDFs (Unpaywall)“: skupno traženje (najviše 25, na zahtjev) za rezultate s DOI-jem i bez PDF-a.
- Već prisutno od 5.0.0 (recenzija ih je tražila): deduplikacija između izvora po DOI-ju, gumb Unpaywall po kartici.
- Nije učinjeno: izravno slanje u pokrenuti Zotero (potrebno testiranje s pravim Zoterom).
- Novi test: `tests/zotero-oa.test.mjs`.

### 5.0.0 — 2026-10-26

- **Istraživačke mape** u „Mojoj knjižnici“: izrada mapa (najviše 30), premještanje referenci među njima, dodavanje osobne bilješke uz svaku; nova spremanja idu u aktivnu mapu. Izvoz mape kao BibTeX/RIS/CSV ili **Markdown** (s bilješkama). Pohranjeno lokalno.
- **Deduplikacija između izvora**: isto djelo koje vrati više API-ja prikazuje se jednom (po DOI-ju ili, bez DOI-ja, po naslovu + godini + prvom autoru); nedostajući PDF/sažetak/DOI nadopunjuju se iz drugih izvora, a kartica pokazuje gdje je još pronađeno.
- **Mreža citata** (OpenAlex, na zahtjev): graf referenci i djela koja citiraju, s popisima, ukupnim brojevima i spremanjem u knjižnicu jednim klikom. Pokrivenost OpenAlexa nepotpuna je i sučelje to navodi.

### 4.3.12 — 2026-10-23
- Ključevi pohrane sada nose prefiks aplikacije (`academisearch.lang`, `academisearch.library`); postojeći podaci (jezik, spremljena knjižnica) automatski se migriraju pri pokretanju, a stare `.fff.json` kopije i dalje se mogu uvesti.
- fff-kit 1.2.0: ispravljena pohrana bez prefiksa

### 4.3.10 — 2026-10-22
- fff-kit 1.1.4: dodirne površine i minimalna veličina teksta

### 4.3.9 — 2026-10-22
- Pristupačnost: jasan prsten fokusa na glavnom polju za pretraživanje i na poljima za DOI, API ključ, knjižnicu i interno pretraživanje (kontrast od najmanje 3:1).

### 4.3.8 — 2026-10-22
- Dodirne površine: gumb „Moja knjižnica“ u podnožju sada je visok najmanje 28 px (ispravak CSS specifičnosti).

### 4.3.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600.000 iteracija, zaštita od clickjackinga

### 4.3.6 — 2026-10-22
- Status po izvoru u prozoru rezultata: svaki API izvor prikazuje OK, ograničenje učestalosti, istek vremena ili blokirano/CORS, uz vidljiv gumb „Ponovi neuspjele izvore“ s odgodom (2 s, 4 s…).
- Predmemorija rezultata u memoriji sesije po izvoru i upitu (manje pogrešaka 429 pri ponovljenim pretragama).
- Mobilni uređaji: bez teksta ispod 12 px i s dodirnim površinama od najmanje 24 px (WCAG 2.5.8).

### 4.3.5 — 2026-10-22
- Ispravak prijevoda: opis (i naziv) u ploči transparentnosti sada prate jezik sučelja.

### 4.3.4 — 2026-10-22
- Naslov stranice, brojač „Pretraživanje…“ i aria-label pretraživanja knjižnice sada prate jezik sučelja.

### 19. listopada 2026. (v4.3.1–4.3.3)
- Opisi 42 izvora i prozor „Pravni uvjeti i GDPR“ prevedeni su na svih 8 jezika (rumunjski pravni tekst ostaje izvornik; prijevodi trebaju pravni pregled).
- Ispravljeno: dijalog „Moja knjižnica“ nije imao boje teme (tekst nečitljiv na tamnoj temi); sada koristi varijable teme.

### 18. listopada 2026. (v4.2.0)
- Novo: ulazna poveznica `#q=<term>` (npr. iz Nota Zero) koja samo unaprijed popunjava polje za pretraživanje; pretraga se ne pokreće sama, a fragment se nakon čitanja uklanja iz adrese.

### 18. listopada 2026. (v4.1.1)
- Izvori koji više ne ostaju crveni/blokirani: arXiv (bez CORS-a) automatski prelazi na arXiv preprinte u OpenAlexu; CORE bez ključa prelazi na OpenAIRE, zatim na OA repozitorije u OpenAlexu; Semantic Scholar ponavlja nakon 429 i zatim prelazi na OpenAlex; Gutenberg ima istek vremena od 8 s i rezervnu opciju na zbirku Gutenberg na Archive.org.
- Svaki izvor ima istek vremena od 30 s, a razlog pogreške pojavljuje se kao opis alata na crvenom čipu.

### 14. listopada 2026. (v4.1.0)
- Lokalno sortiranje po relevantnosti u prozoru rezultata (FFF.search).
- „Moja knjižnica“ (ključ `localStorage` `academisearch.library`) s pretraživanjem i izvozom u BibTeX/RIS/CSV.
- Sigurnosna kopija `.fff.json` preko zajedničkih modula (core, label, bundle, search); verzija prikazana u podnožju.
- Novi testovi: `tests/fff-r8.test.mjs`.

### 12. listopada 2026. (v4.0.4)
- 4.0.4 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026. (v4.0.3)
- Ispravljeno odrezivanje gumba TRAŽI na zaslonima od 360 px i povećane male dodirne površine (gumbi, filtri, polja).
- Tipka „/“ prebacuje fokus na polje za pretraživanje; pretrage iz trenutačne sesije pojavljuju se kao prijedlozi (samo u memoriji, ne spremaju se).

### 11. listopada 2026. (v4.0.3)
- Sigurnost: svih 34 ugrađenih atributa `on*` zamijenjeno je delegiranim dispečerom (`data-act` + jedan slušatelj); CSP politika sada koristi `script-src` s hashom, bez `'unsafe-inline'` za skripte.
- Izvoz filtriranih rezultata u BibTeX / RIS / CSV; poruke na svih 7 jezika.
- Provjera i čišćenje polja DOI, s pristupačnom porukom o pogrešci (`role="status"`).

### 11. listopada 2026. (v4.0.1)
- Pristupačnost: sadržaj je omotan u <main>, izvori su sada elementi s važećom ulogom `checkbox` (axe: 0 prekršaja).
- Dodano upozorenje o autorskim pravima izvorima 101books.club i Scribd Downloader (opis/opis alata), uz jasno isticanje da nisu izvori otvorenog pristupa.
- Verzija u prozoru „Pravni uvjeti“ i datum ažuriranja: 4.0.1, 11. listopada 2026.

## Licencija

MIT — vidi datoteku LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

AcademiSearch je metatražilica u jednoj HTML datoteci nad 42 akademska izvora otvorenog pristupa (11 s rezultatima uživo putem API-ja, 31 kao portali s izravnom poveznicom), sa sučeljem na 8 jezika. Nije offline: pretrage idu izravno iz preglednika prema API-jima trećih strana, a arXiv/Semantic Scholar mogu koristiti CORS proxy allorigins.win samo ako izričito označite neobaveznu kućicu (prema zadanim postavkama isključeno). Pohranjuju se samo jezik sučelja (localStorage) i neobavezni API ključevi (sessionStorage). Licencija MIT. Filtrirani rezultati mogu se izvesti kao BibTeX, RIS ili CSV (generiraju se lokalno).

Revizija, 2. krug (2026-10-11): proxy allorigins.win postao je po izboru. Revizija: 2026-10-10 — provjereni su kod (mrežni zahtjevi, escapiranje rezultata API-ja, CORS proxy: API ključevi šalju se samo u izravnom zaglavlju, nikada preko proxyja), pristupačnost (axe) i rad (offline pretraga: pogreške izvora su obrađene). Broj „42 izvora“ slaže se: 11 API + 31 portal.
