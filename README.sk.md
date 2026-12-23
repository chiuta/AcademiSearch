# AcademiSearch

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 5.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** na vyhľadávanie je potrebný internet (API zdrojov)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jednotný akademický vyhľadávač v jedinom súbore HTML: 42 zdrojov s otvoreným prístupom, 8 jazykov rozhrania.

**Živá aplikácia:** https://chiuta.github.io/AcademiSearch/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

AcademiSearch je aplikácia v jedinom súbore `index.html`, ktorá naraz dopytuje viacero akademických zdrojov (články, preprinty, knihy, záverečné práce, výskumné dáta) a zobrazuje výsledky v spoločnom okne. Pri niektorých zdrojoch sa výsledky získavajú priamo cez API; pri ostatných aplikácia ponúka priamy odkaz na stránku vyhľadávania daného portálu. Podľa textu v aplikácii je zdrojov 42: 11 s výsledkami naživo cez API a 31 portálov s priamym odkazom.

## Funkcie

- Rozhranie v 8 jazykoch: rumunčina, angličtina, francúzština, nemčina, španielčina, portugalčina, taliančina, maďarčina (tlačidlá RO / EN / FR / DE / ES / PT / IT / HU).
- Predvoľby vyhľadávania: „Všetky zdroje“, „Študent / Doktorand“, „Výskumník / Pedagogický zamestnanec“, „Knihy a učebnice“, „Rumunské zdroje“, „Románske jazyky“.
- Panel „Zapnuté zdroje“ s individuálnym zaškrtávaním zdrojov.
- Filtre podľa kategórie (Články, Preprint, Knihy, Záverečné práce, Dáta) a podľa jazyka (EN, RO, FR, DE, ES, PT, IT).
- Výsledky s filtrami „S PDF“ a „S DOI“ a postupným načítavaním výsledkov.
- Pole „DOI / URL“ s tlačidlami „Open Access“ a „Unpaywall“: aplikácia hľadá verziu s otvoreným prístupom cez CrossRef (ak DOI chýba), Unpaywall, OpenAIRE a vyhľadávanie podľa názvu v Unpaywall.
- Voliteľné polia pre kľúč API služby CORE a kľúč API služby Semantic Scholar.
- Export filtrovaných výsledkov do BibTeX, RIS alebo CSV (súbor sa vytvára lokálne v prehliadači, bez sieťových požiadaviek). Zoznam autorov sa exportuje tak, ako ho vráti zdroj (niektoré zdroje zoznam skracujú), a polia CSV, ktoré začínajú znakmi `=`, `+`, `-` alebo `@`, sa neutralizujú.
- Pole „DOI / URL“ čistí predpony (`doi:`, `https://doi.org/`) a zobrazí zrozumiteľnú správu, keď je formát DOI neplatný.
- Kláves `/` presunie fokus do vyhľadávacieho poľa; navrhujú sa vyhľadávania z aktuálnej relácie (nič sa neukladá).
- Okno „Právne podmienky a GDPR“ zobrazené v jazyku rozhrania: rumunský text je originál; preklady do ostatných 7 jazykov (11 sekcií) sú automatické, nepridávajú žiadne ustanovenia a **potrebujú kontrolu právnym odborníkom**.
- Popisy 42 zdrojov (čipy, popisky, nadpisy sekcií a karty portálov) sú dostupné vo všetkých 8 jazykoch; preklady okrem RO a EN sú automatické a neoverili ich rodení hovoriaci.
- **Zotero (5.1.0):** tlačidlo „Zotero“ (výsledky a knižnica) stiahne zoznam ako RIS, ktorý Zotero importuje (Súbor → Importovať…). Každá karta výsledku obsahuje aj neviditeľné metadáta COinS (`Z3988`), aby Zotero Connector dokázal rozpoznať položky na stránke. Lokálne, bez siete. **Priame odoslanie do spusteného Zotera nie je implementované a ani nebude**: lokálny konektor Zotera počúva na `127.0.0.1:23119` a CSP stránky (`connect-src` obmedzený na uvedené hostiteľské servery API) zakazuje pripojenie k nemu; uvoľnenie CSP kvôli povoleniu localhostu sa zámerne nevykonalo (oslabilo by to politiku pre všetkých návštevníkov a bez skutočného Zotera by sa to nedalo otestovať). Použite stiahnutie RIS alebo Zotero Connector na stránke označenej COinS.
- **Hromadné bezplatné PDF (5.1.0):** tlačidlo „Free PDFs (Unpaywall)“ na požiadanie vyhľadá až 25 filtrovaných výsledkov, ktoré majú DOI, ale nemajú PDF (3 požiadavky naraz), a pripojí iba skutočné `url_for_pdf` z Unpaywall. Tým sa tieto DOI odošlú na `api.unpaywall.org` (už je v zozname hostiteľských serverov vyššie); nič sa neodošle, kým tlačidlo nestlačíte.

## Nové funkcie (4.1.0)

- **Triedenie podľa relevantnosti** filtrovaných výsledkov v okne výsledkov: lokálne vyhľadávanie (BM25, tolerancia preklepov, diakritika sa ignoruje) v už získaných názvoch a abstraktoch; staré doslovné porovnávanie zostáva. Nevytvára žiadne sieťové požiadavky.
- **„Moja knižnica“**: tlačidlá uložiť/odstrániť na každej karte; okno s vyhľadávaním v knižnici, exportom do BibTeX / RIS / CSV a dvojkrokovým mazaním. Najviac 500 záznamov, uložených iba v tomto prehliadači.
- Záloha `.fff.json` (spoločný modul „fff-kit“, lokálne, bez siete): otvára sa z dialógu, ktorý sa zobrazí po kliknutí na verziu v pätičke (export, export šifrovaný heslom, import s potvrdením, zmazanie údajov aplikácie). Záloha obsahuje knižnicu a jazyk rozhrania.
- Nové texty knižnice sú v rumunčine, angličtine, francúzštine, nemčine, španielčine, portugalčine, taliančine a maďarčine; **preklady neoverili rodení hovoriaci.**

## Používateľská príručka

1. Otvorte stránku a v hornom rohu zvoľte jazyk rozhrania (RO, EN, FR, DE, ES, PT, IT, HU).
2. Zvoľte predvoľbu (napríklad „Študent / Doktorand“) alebo otvorte „Zapnuté zdroje“ a požadované zdroje zaškrtnite ručne.
3. Voliteľne zúžte výber podľa KATEGÓRIE a JAZYKA.
4. Napíšte výraz do vyhľadávacieho poľa a stlačte Enter alebo tlačidlo „HĽADAŤ“.
5. V okne výsledkov použite filtre „S PDF“ / „S DOI“; zatvorte tlačidlom „Zavrieť“ alebo klávesom Escape.
6. Pri známom článku vložte DOI alebo URL do poľa „DOI / URL“ a stlačte „Open Access“ (alebo „Unpaywall“).
7. Pre CORE a Semantic Scholar môžete zadať kľúč API a stlačiť „Uložiť“ (kľúče sú voliteľné).

## Súkromie a sieť

- Lokálne: jazyk rozhrania sa uchováva v `localStorage` (`academisearch.lang`); osobná knižnica v `localStorage` (`academisearch.library`, najviac 500 záznamov, neopúšťa prehliadač); zadané kľúče API sa uchovávajú v `sessionStorage` a po zatvorení karty zmiznú. Aplikácia nepoužíva cookies.
- Sieť: aplikácia NIE JE offline. Pri každom vyhľadávaní sa hľadaný výraz posiela aktívnym externým službám priamo z prehliadača: OpenAlex, CrossRef, CORE, Semantic Scholar, arXiv, Europe PMC (ebi.ac.uk), DOAJ, Zenodo, Open Library, Internet Archive, Project Gutenberg (gutendex.com). Pri „Open Access“ / „Unpaywall“ sa kontaktujú CrossRef, Unpaywall a OpenAIRE.
- Proxy CORS (na výslovné zapnutie, predvolene vypnutá): arXiv a Semantic Scholar sa dopytujú priamo. Iba ak výslovne zaškrtnete „Allow the public proxy allorigins.win“ (vedľa polí pre kľúče API; platí po dobu trvania karty) a prehliadač priamu požiadavku zablokuje (CORS), táto požiadavka sa odošle znova cez `api.allorigins.win`, ktorý môže vidieť URL dopytu (hľadaný výraz). Kľúče API cez proxy nikdy neprechádzajú.
- Požiadavky na Unpaywall obsahujú kontaktnú adresu prevádzkovateľa (`academisearch@alexio.tf`). OpenAlex vo februári 2026 nahradil svoj „polite pool“ bezplatnými kľúčmi API a `mailto` ignoruje: základné dopyty fungujú bez kľúča a vlastný voliteľný kľúč môžete pridať v pätičke (uchováva sa iba v tomto prehliadači).
- Portály s priamym odkazom sa kontaktujú, iba ak odkaz otvoríte.
- Fonty/CDN: overené pri audite (2026-10-10): nenačítavajú sa žiadne skripty, fonty ani štýly z CDN; fonty sú zabudované a politika CSP stránky (`connect-src`; `script-src` s hashom, bez `unsafe-inline`) obmedzuje požiadavky na vyššie uvedených hostiteľov.

## Lokálne spustenie / offline

Stiahnite `index.html` a otvorte ho v prehliadači. Rozhranie sa spustí lokálne, ale na vyhľadávanie je potrebné pripojenie na internet.

## História / Zoznam zmien

### 5.1.1 — 2026-10-27
- Iba dokumentácia: priame odoslanie do spusteného Zotera je zdokumentované ako neimplementované (CSP zakazuje pripojenie k `127.0.0.1:23119` a neuvoľnilo sa). Bez zmeny kódu.

### 5.1.0 — 2026-10-27
- Export do Zotera (RIS) a neviditeľné metadáta COinS na kartách pre Zotero Connector.
- Tlačidlo „Free PDFs (Unpaywall)“: hromadné vyhľadanie (max. 25, na požiadanie) pre výsledky s DOI a bez PDF.
- Už prítomné od 5.0.0 (vyžiadala si ich recenzia): deduplikácia medzi zdrojmi podľa DOI, tlačidlo Unpaywall na každej karte.
- Nevykonané: priame odoslanie do spusteného Zotera (vyžaduje testovanie so skutočným Zoterom).
- Nový test: `tests/zotero-oa.test.mjs`.

### 5.0.0 — 2026-10-26

- **Výskumné priečinky** v „Mojej knižnici“: vytváranie priečinkov (max. 30), presúvanie referencií medzi nimi, pridanie osobnej poznámky ku každej; nové uloženia idú do aktívneho priečinka. Export priečinka ako BibTeX/RIS/CSV alebo **Markdown** (s poznámkami). Uložené lokálne.
- **Deduplikácia medzi zdrojmi**: to isté dielo vrátené viacerými API sa zobrazí raz (podľa DOI alebo, bez DOI, podľa názvu + roku + prvého autora); chýbajúce PDF/abstrakt/DOI sa doplnia z iných zdrojov a karta ukáže, kde ešte bolo nájdené.
- **Citačná sieť** (OpenAlex, na požiadanie): graf referencií a citujúcich prác so zoznamami, súčtami a uložením do knižnice jedným kliknutím. Pokrytie OpenAlex je neúplné a rozhranie to uvádza.

### 4.3.12 — 2026-10-23
- Kľúče úložiska teraz nesú predponu aplikácie (`academisearch.lang`, `academisearch.library`); existujúce údaje (jazyk, uložená knižnica) sa pri spustení automaticky migrujú a staré zálohy `.fff.json` sa stále dajú importovať.
- fff-kit 1.2.0: opravené úložisko bez predpony

### 4.3.10 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu

### 4.3.9 — 2026-10-22
- Prístupnosť: jasný obrys fokusu na hlavnom vyhľadávacom poli a na poliach DOI, kľúča API, knižnice a vnútorného vyhľadávania (kontrast aspoň 3:1).

### 4.3.8 — 2026-10-22
- Dotykové plochy: tlačidlo „Moja knižnica“ v pätičke má teraz výšku aspoň 28 px (oprava špecifickosti CSS).

### 4.3.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu

### 4.3.6 — 2026-10-22
- Stav podľa zdroja v okne výsledkov: každý zdroj API zobrazí OK, limit rýchlosti, vypršanie času alebo zablokované/CORS, plus viditeľné tlačidlo „Zopakovať neúspešné zdroje“ s odkladom (2 s, 4 s…).
- Vyrovnávacia pamäť výsledkov v pamäti relácie podľa zdroja a dopytu (menej chýb 429 pri opakovaných vyhľadávaniach).
- Mobil: žiadny text pod 12 px a dotykové plochy aspoň 24 px (WCAG 2.5.8).

### 4.3.5 — 2026-10-22
- Oprava prekladu: popis (a názov) v paneli transparentnosti teraz sledujú jazyk rozhrania.

### 4.3.4 — 2026-10-22
- Titulok stránky, počítadlo „Hľadá sa…“ a aria-label vyhľadávania v knižnici teraz sledujú jazyk rozhrania.

### 19. októbra 2026 (v4.3.1–4.3.3)
- Popisy 42 zdrojov a okno „Právne podmienky a GDPR“ sú preložené do všetkých 8 jazykov (rumunský právny text zostáva originálom; preklady potrebujú právnu kontrolu).
- Opravené: dialóg „Moja knižnica“ nemal farby témy (text nečitateľný na tmavej téme); teraz používa premenné témy.

### 18. októbra 2026 (v4.2.0)
- Nové: vstupný odkaz `#q=<term>` (napr. z Nota Zero), ktorý iba predvyplní vyhľadávacie pole; vyhľadávanie sa samo nespustí a fragment sa po prečítaní odstráni z adresy.

### 18. októbra 2026 (v4.1.1)
- Zdroje, ktoré už nezostávajú červené/zablokované: arXiv (bez CORS) automaticky prepne na preprinty arXiv v OpenAlex; CORE bez kľúča prepne na OpenAIRE, potom na OA repozitáre v OpenAlex; Semantic Scholar po 429 skúsi znova a potom prepne na OpenAlex; Gutenberg má vypršanie času 8 s a záložné prepnutie na kolekciu Gutenberg na Archive.org.
- Každý zdroj má vypršanie času 30 s a dôvod chyby sa zobrazí ako popisok na červenom čipe.

### 14. októbra 2026 (v4.1.0)
- Lokálne triedenie podľa relevantnosti v okne výsledkov (FFF.search).
- „Moja knižnica“ (kľúč `localStorage` `academisearch.library`) s vyhľadávaním a exportom do BibTeX/RIS/CSV.
- Záloha `.fff.json` cez spoločné moduly (core, label, bundle, search); verzia zobrazená v pätičke.
- Nové testy: `tests/fff-r8.test.mjs`.

### 12. októbra 2026 (v4.0.4)
- 4.0.4 — 2026-10-12: v aplikácii sa zobrazuje verzia a dátum poslednej aktualizácie

### 11. októbra 2026 (v4.0.3)
- Opravené orezanie tlačidla HĽADAŤ na obrazovkách so šírkou 360 px a zväčšené malé dotykové plochy (tlačidlá, filtre, polia).
- Kláves „/“ presunie fokus do vyhľadávacieho poľa; vyhľadávania z aktuálnej relácie sa zobrazia ako návrhy (iba v pamäti, neukladajú sa).

### 11. októbra 2026 (v4.0.3)
- Bezpečnosť: všetkých 34 vložených atribútov `on*` bolo nahradených delegovaným dispečerom (`data-act` + jeden poslucháč); politika CSP teraz používa `script-src` s hashom, bez `'unsafe-inline'` pre skripty.
- Export filtrovaných výsledkov do BibTeX / RIS / CSV; správy vo všetkých 7 jazykoch.
- Validácia a čistenie poľa DOI s prístupnou chybovou správou (`role="status"`).

### 11. októbra 2026 (v4.0.1)
- Prístupnosť: obsah je zabalený v <main>, zdroje sú teraz prvky s platnou rolou `checkbox` (axe: 0 porušení).
- K zdrojom 101books.club a Scribd Downloader pridané upozornenie na autorské práva (popis/popisok), ktoré objasňuje, že nejde o zdroje s otvoreným prístupom.
- Verzia v okne „Právne podmienky“ a dátum aktualizácie: 4.0.1, 11. októbra 2026.

## Licencia

MIT — pozri súbor LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

AcademiSearch je metavyhľadávací nástroj v jedinom súbore HTML nad 42 akademickými zdrojmi s otvoreným prístupom (11 s výsledkami naživo cez API, 31 ako portály s priamym odkazom) s rozhraním v 8 jazykoch. Nie je offline: vyhľadávania idú priamo z prehliadača do API tretích strán a arXiv/Semantic Scholar môžu používať proxy CORS allorigins.win iba vtedy, ak výslovne zaškrtnete voliteľné políčko (predvolene vypnuté). Ukladá sa iba jazyk rozhrania (localStorage) a voliteľné kľúče API (sessionStorage). Licencia MIT. Filtrované výsledky možno exportovať ako BibTeX, RIS alebo CSV (vytvárajú sa lokálne).

Audit, 2. kolo (2026-10-11): proxy allorigins.win sa stala voliteľnou. Audit: 2026-10-10 — overený kód (sieťové požiadavky, escapovanie výsledkov API, proxy CORS: kľúče API sa posielajú iba v priamej hlavičke, nikdy cez proxy), prístupnosť (axe) a fungovanie (vyhľadávanie offline: chyby zdrojov sú ošetrené). Údaj „42 zdrojov“ sedí: 11 API + 31 portálov.
