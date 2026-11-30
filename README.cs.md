# AcademiSearch

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 5.3.3 · **Poslední aktualizace:** 22. 11. 2026

**Stav:** stabilní · **Offline:** pro vyhledávání potřebuje internet (API zdrojů)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jednotný akademický vyhledávač v jediném souboru HTML: 42 zdrojů s otevřeným přístupem, 8 jazyků rozhraní.

**Živá aplikace:** https://chiuta.github.io/AcademiSearch/

![Snímek obrazovky](screenshot.en.png)

## Co to je

AcademiSearch je aplikace v jediném souboru `index.html`, která se dotazuje několika akademických zdrojů najednou (články, preprinty, knihy, disertace, výzkumná data) a zobrazuje výsledky ve společném okně. U části zdrojů se výsledky získávají přímo přes API; u ostatních aplikace nabízí přímý odkaz na stránku vyhledávání daného portálu. Podle textu v aplikaci je zdrojů 42: 11 s živými výsledky přes API a 31 portálů s přímým odkazem.

## Funkce

- Rozhraní v 8 jazycích: rumunština, angličtina, francouzština, němčina, španělština, portugalština, italština, maďarština (tlačítka RO / EN / FR / DE / ES / PT / IT / HU).
- Předvolby vyhledávání: „Všechny zdroje“, „Student / Doktorand“, „Výzkumník / Akademický pracovník“, „Knihy a učebnice“, „Rumunské zdroje“, „Románské jazyky“.
- Panel „Povolené zdroje“ s individuálním zaškrtáváním zdrojů.
- Filtry podle kategorie (Články, Preprint, Knihy, Disertace, Data) a podle jazyka (EN, RO, FR, DE, ES, PT, IT).
- Výsledky s filtry „S PDF“ a „S DOI“ a postupným načítáním výsledků.
- Pole „DOI / URL“ s tlačítky „Open Access“ a „Unpaywall“: aplikace hledá verzi s otevřeným přístupem přes CrossRef (pokud DOI chybí), Unpaywall, OpenAIRE a vyhledávání podle názvu v Unpaywall.
- Volitelná pole pro klíč API služby CORE a klíč API služby Semantic Scholar.
- Export filtrovaných výsledků do BibTeX, RIS nebo CSV (soubor vytvořený lokálně v prohlížeči, bez síťových požadavků). Seznam autorů se exportuje tak, jak jej zdroj vrátí (některé zdroje seznam zkracují), a pole CSV začínající znaky `=`, `+`, `-` nebo `@` jsou neutralizována.
- Pole „DOI / URL“ odstraňuje předpony (`doi:`, `https://doi.org/`) a při neplatném formátu DOI zobrazí srozumitelnou zprávu.
- Klávesa `/` přesune fokus do vyhledávacího pole; navrhují se vyhledávání z aktuální relace (nic se neukládá).
- Okno „Právní podmínky a GDPR“ zobrazené v jazyce rozhraní: rumunský text je originál; překlady do dalších 7 jazyků (11 oddílů) jsou automatické, nepřidávají žádná ustanovení a **vyžadují kontrolu právním odborníkem**.
- Popisy 42 zdrojů (štítky, popisky, nadpisy sekcí a karty portálů) jsou dostupné ve všech 8 jazycích; překlady jiné než RO a EN jsou automatické a nebyly ověřeny rodilými mluvčími.
- **Zotero (5.1.0):** tlačítko „Zotero“ (výsledky a knihovna) stáhne seznam jako RIS, který Zotero importuje (Soubor → Importovat…). Každá karta výsledku nese také neviditelná metadata COinS (`Z3988`), aby Zotero Connector mohl rozpoznat položky na stránce. Lokálně, bez sítě. **Přímé odeslání do spuštěného Zotera není implementováno a ani nebude**: lokální konektor Zotera naslouchá na `127.0.0.1:23119` a CSP stránky (`connect-src` omezené na uvedené hostitele API) připojení k němu zakazuje; uvolnění CSP pro povolení localhostu záměrně provedeno nebylo (oslabilo by to politiku pro každého návštěvníka a nešlo by to otestovat bez skutečného Zotera). Použijte místo toho stažení RIS nebo Zotero Connector na stránce označené COinS.
- **Bezplatná PDF hromadně (5.1.0):** tlačítko „Bezplatná PDF (Unpaywall)“ na vyžádání vyhledá až 25 filtrovaných výsledků, které mají DOI, ale nemají PDF (3 požadavky najednou), a připojí pouze skutečné `url_for_pdf` z Unpaywall. Tím se tato DOI odešlou na `api.unpaywall.org` (již v seznamu hostitelů výše); dokud tlačítko nestisknete, nic se neodesílá.

## Nové funkce (4.1.0)

- **Řazení podle relevance** filtrovaných výsledků v okně výsledků: lokální vyhledávání (BM25, tolerance překlepů, ignorování diakritiky) v již načtených názvech a abstraktech; staré doslovné párování zůstává. Neprovádí žádné síťové požadavky.
- **„Moje knihovna“**: tlačítka pro uložení/odebrání na každé kartě; okno s vyhledáváním v knihovně, exportem BibTeX / RIS / CSV a dvoukrokovým mazáním. Nejvýše 500 záznamů, uchovávaných pouze v tomto prohlížeči.
- Záložní kopie `.fff.json` (společný modul „fff-kit“, lokální, bez sítě): otevírá se z dialogu, který se zobrazí po kliknutí na verzi v zápatí (export, export šifrovaný heslem, import s potvrzením, smazání dat aplikace). Kopie zahrnuje knihovnu a jazyk rozhraní.
- Nové texty knihovny jsou v rumunštině, angličtině, francouzštině, němčině, španělštině, portugalštině, italštině a maďarštině; **překlady nebyly ověřeny rodilými mluvčími.**

## Uživatelská příručka

1. Otevřete stránku a vyberte jazyk rozhraní v horním rohu (RO, EN, FR, DE, ES, PT, IT, HU).
2. Vyberte předvolbu (například „Student / Doktorand“) nebo otevřete „Povolené zdroje“ a zaškrtněte požadované zdroje ručně.
3. Volitelně zúžte výběr podle KATEGORIE a JAZYKA.
4. Zadejte hledaný výraz do vyhledávacího pole a stiskněte Enter nebo tlačítko „HLEDAT“.
5. V okně výsledků použijte filtry „S PDF“ / „S DOI“; zavřete tlačítkem „Zavřít“ nebo klávesou Escape.
6. U známého článku vložte DOI nebo URL do pole „DOI / URL“ a stiskněte „Open Access“ (nebo „Unpaywall“).
7. Pro CORE a Semantic Scholar můžete zadat klíč API a stisknout „Uložit“ (klíče jsou volitelné).

## Soukromí a síť

- Lokálně: jazyk rozhraní se uchovává v `localStorage` (`academisearch.lang`); osobní knihovna v `localStorage` (`academisearch.library`, nejvýše 500 záznamů, neopouští prohlížeč); zadané klíče API se uchovávají v `sessionStorage` a po zavření karty zmizí. Aplikace nepoužívá cookies.
- Síť: aplikace NENÍ offline. Při každém vyhledávání se hledaný výraz odesílá aktivním externím službám přímo z prohlížeče: OpenAlex, CrossRef, CORE, Semantic Scholar, arXiv, Europe PMC (ebi.ac.uk), DOAJ, Zenodo, Open Library, Internet Archive, Project Gutenberg (gutendex.com). Při „Open Access“ / „Unpaywall“ se kontaktují CrossRef, Unpaywall a OpenAIRE.
- Proxy CORS (na výslovné přání, ve výchozím stavu vypnutá): arXiv a Semantic Scholar se dotazují přímo. Pouze pokud výslovně zaškrtnete „Povolit veřejnou proxy allorigins.win“ (vedle polí pro klíče API; platí po dobu existence karty) a prohlížeč přímý požadavek zablokuje (CORS), je tento požadavek znovu odeslán přes `api.allorigins.win`, které vidí URL dotazu (hledaný výraz). Klíče API přes proxy nikdy neprocházejí.
- Požadavky na Unpaywall obsahují kontaktní adresu provozovatele (`academisearch@alexio.tf`). OpenAlex v únoru 2026 nahradil svůj „polite pool“ bezplatnými klíči API a `mailto` ignoruje: základní dotazy fungují bez klíče a v zápatí můžete přidat vlastní volitelný klíč (uchovává se pouze v tomto prohlížeči).
- Portály s přímým odkazem se kontaktují, jen pokud odkaz otevřete.
- Písma/CDN: ověřeno při auditu (2026-10-10): z CDN se nenačítají žádné skripty, písma ani styly; písma jsou vestavěná a politika CSP stránky (`connect-src`; `script-src` s hashem, bez `unsafe-inline`) omezuje požadavky na výše uvedené hostitele.

## Lokální spuštění / offline

Stáhněte `index.html` a otevřete jej v prohlížeči. Rozhraní se spustí lokálně, ale vyhledávání vyžaduje připojení k internetu.

## Historie / Seznam změn

### 5.1.1 — 2026-10-27
- Pouze dokumentace: přímé odeslání do spuštěného Zotera je zdokumentováno jako neimplementované (CSP zakazuje připojení k `127.0.0.1:23119` a nebyla uvolněna). Žádná změna kódu.

### 5.1.0 — 2026-10-27
- Export do Zotera (RIS) a neviditelná metadata COinS na kartách pro Zotero Connector.
- Tlačítko „Bezplatná PDF (Unpaywall)“: hromadné vyhledání (max. 25, na vyžádání) pro výsledky s DOI a bez PDF.
- Přítomno již od 5.0.0 (vyžádala si to revize): deduplikace napříč zdroji podle DOI, tlačítko Unpaywall u každé karty.
- Neprovedeno: přímé odeslání do spuštěného Zotera (vyžaduje test se skutečným Zoterem).
- Nový test: `tests/zotero-oa.test.mjs`.

### 5.0.0 — 2026-10-26

- **Výzkumné složky** v Mé knihovně: vytváření složek (max. 30), přesouvání odkazů mezi nimi, přidání osobní poznámky ke každému; nová uložení jdou do aktivní složky. Export složky jako BibTeX/RIS/CSV nebo **Markdown** (s poznámkami). Ukládá se lokálně.
- **Deduplikace napříč zdroji**: stejné dílo vrácené několika API se zobrazí jednou (podle DOI nebo, bez DOI, názvu + roku + prvního autora); chybějící PDF/abstrakt/DOI se doplní z ostatních zdrojů a karta ukazuje, kde bylo dílo nalezeno ještě.
- **Citační síť** (OpenAlex, na vyžádání): graf citovaných a citujících děl se seznamy, součty a uložením do knihovny jedním kliknutím. Pokrytí OpenAlex je neúplné a rozhraní to uvádí.

### 4.3.12 — 2026-10-23
- Klíče úložiště nyní nesou předponu aplikace (`academisearch.lang`, `academisearch.library`); stávající data (jazyk, uložená knihovna) se při spuštění automaticky migrují a staré kopie `.fff.json` lze stále importovat.
- fff-kit 1.2.0: opraveno úložiště bez předpony

### 4.3.10 — 2026-10-22
- fff-kit 1.1.4: dotykové cíle a minimální velikost textu

### 4.3.9 — 2026-10-22
- Přístupnost: výrazný rámeček fokusu na hlavním vyhledávacím poli a na polích DOI, klíče API, knihovny a interního vyhledávání (kontrast alespoň 3:1).

### 4.3.8 — 2026-10-22
- Dotykové cíle: tlačítko „Moje knihovna“ v zápatí je nyní vysoké alespoň 28 px (oprava specificity CSS).

### 4.3.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu

### 4.3.6 — 2026-10-22
- Stav jednotlivých zdrojů v okně výsledků: každý zdroj API zobrazí OK, limit četnosti, vypršení času nebo zablokováno/CORS, plus viditelné tlačítko „Zkusit znovu neúspěšné zdroje“ s odstupňovanou prodlevou (2 s, 4 s…).
- Cache relace v paměti pro výsledky podle zdroje a dotazu (méně chyb 429 při opakovaném vyhledávání).
- Mobilní zařízení: žádný text menší než 12 px a dotykové cíle alespoň 24 px (WCAG 2.5.8).

### 4.3.5 — 2026-10-22
- Oprava překladu: popis (a název) v panelu transparentnosti nyní sledují jazyk rozhraní.

### 4.3.4 — 2026-10-22
- Název stránky, počítadlo „Vyhledávání…“ a aria-label vyhledávání v knihovně nyní sledují jazyk rozhraní.

### 19. října 2026 (v4.3.1–4.3.3)
- Popisy 42 zdrojů a okno „Právní podmínky a GDPR“ jsou přeloženy do všech 8 jazyků (rumunský právní text zůstává originálem; překlady vyžadují právní kontrolu).
- Opraveno: dialog „Moje knihovna“ neměl barvy motivu (text nečitelný na tmavém motivu); nyní používá proměnné motivu.

### 18. října 2026 (v4.2.0)
- Nové: vstupní odkaz `#q=<výraz>` (např. z Nota Zero), který pouze předvyplní vyhledávací pole; vyhledávání se samo nespustí a fragment se po přečtení z adresy odstraní.

### 18. října 2026 (v4.1.1)
- Zdroje, které již nezůstávají červené/zablokované: arXiv (bez CORS) se automaticky přepne na preprinty arXiv v OpenAlex; CORE bez klíče se přepne na OpenAIRE, poté na repozitáře OA v OpenAlex; Semantic Scholar po chybě 429 zkusí znovu a poté se přepne na OpenAlex; Gutenberg má časový limit 8 s a záložní řešení v kolekci Gutenberg na Archive.org.
- Každý zdroj má časový limit 30 s a důvod chyby se zobrazí jako popisek na červeném štítku.

### 14. října 2026 (v4.1.0)
- Lokální řazení podle relevance v okně výsledků (FFF.search).
- „Moje knihovna“ (klíč `localStorage` `academisearch.library`) s vyhledáváním a exportem BibTeX/RIS/CSV.
- Záložní kopie `.fff.json` přes společné moduly (core, label, bundle, search); verze zobrazená v zápatí.
- Nové testy: `tests/fff-r8.test.mjs`.

### 12. října 2026 (v4.0.4)
- 4.0.4 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci

### 11. října 2026 (v4.0.3)
- Opraveno ořezávání tlačítka HLEDAT na obrazovkách 360 px a zvětšeny malé dotykové cíle (tlačítka, filtry, políčka).
- Klávesa „/“ přesune fokus do vyhledávacího pole; vyhledávání z aktuální relace se zobrazují jako návrhy (pouze v paměti, neukládají se).

### 11. října 2026 (v4.0.3)
- Zabezpečení: všech 34 vložených atributů `on*` bylo nahrazeno delegovaným dispečerem (`data-act` + jediný posluchač); politika CSP nyní používá `script-src` s hashem, bez `'unsafe-inline'` pro skripty.
- Export filtrovaných výsledků do BibTeX / RIS / CSV; zprávy ve všech 7 jazycích.
- Validace a čištění pole DOI s přístupnou chybovou zprávou (`role="status"`).

### 11. října 2026 (v4.0.1)
- Přístupnost: obsah je zabalen do <main>, zdroje jsou nyní prvky s platnou rolí `checkbox` (axe: 0 porušení).
- Ke zdrojům 101books.club a Scribd Downloader přidáno upozornění na autorská práva (popis/popisek), které zřetelně uvádí, že nejde o zdroje s otevřeným přístupem.
- Verze v okně „Právní podmínky“ a datum aktualizace: 4.0.1, 11. října 2026.

## Licence

MIT — viz soubor LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

AcademiSearch je metavyhledávací nástroj v jediném souboru HTML nad 42 akademickými zdroji s otevřeným přístupem (11 s živými výsledky API, 31 jako portály s přímým odkazem) s rozhraním v 8 jazycích. Není offline: vyhledávání jde přímo z prohlížeče na API třetích stran a arXiv/Semantic Scholar mohou použít proxy CORS allorigins.win pouze tehdy, pokud výslovně zaškrtnete volitelné políčko (ve výchozím stavu vypnuto). Ukládá se pouze jazyk rozhraní (localStorage) a volitelné klíče API (sessionStorage). Licence MIT. Filtrované výsledky lze exportovat jako BibTeX, RIS nebo CSV (generuje se lokálně).

Audit 2. kola (2026-10-11): proxy allorigins.win se stala volitelnou. Audit: 2026-10-10 — ověřen kód (síťové požadavky, escapování výsledků API, proxy CORS: klíče API se odesílají pouze v přímé hlavičce, nikdy přes proxy), přístupnost (axe) a provoz (vyhledávání offline: chyby zdrojů jsou ošetřeny). Údaj „42 zdrojů“ sedí: 11 API + 31 portálů.
