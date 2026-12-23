# AcademiSearch

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 5.3.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Jashtë linje:** kërkon internet për kërkim (API-t e burimeve)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një motor i unifikuar kërkimi akademik në një skedar të vetëm HTML: 42 burime me akses të hapur, 8 gjuhë ndërfaqeje.

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/AcademiSearch/

![Screenshot](screenshot.en.png)

## Çfarë është

AcademiSearch është një aplikacion në një skedar të vetëm `index.html` që kërkon njëkohësisht në disa burime akademike (artikuj, parabotime, libra, teza, të dhëna kërkimore) dhe i shfaq rezultatet në një dritare të përbashkët. Për disa nga burimet rezultatet merren drejtpërdrejt përmes një API-je; për të tjerat aplikacioni ofron një lidhje të drejtpërdrejtë me faqen e kërkimit të atij portali. Sipas tekstit në aplikacion, ka 42 burime: 11 me rezultate të drejtpërdrejta përmes një API-je dhe 31 portale me lidhje të drejtpërdrejtë.

## Veçoritë

- Ndërfaqe në 8 gjuhë: rumanisht, anglisht, frëngjisht, gjermanisht, spanjisht, portugalisht, italisht, hungarisht (butonat RO / EN / FR / DE / ES / PT / IT / HU).
- Paravendosje kërkimi: "Të gjitha burimet", "Student / Doktorant", "Studiues / Personel mësimdhënës", "Libra dhe tekste mësimore", "Burime rumune", "Gjuhët romane".
- Një panel "Burimet e aktivizuara" me shënim individual të burimeve.
- Filtra sipas kategorisë (Artikuj, Parabotim, Libra, Teza, Të dhëna) dhe sipas gjuhës (EN, RO, FR, DE, ES, PT, IT).
- Rezultate me filtrat "Me PDF" dhe "Me DOI" dhe ngarkim progresiv të rezultateve.
- Një fushë "DOI / URL" me butonat "Open Access" dhe "Unpaywall": aplikacioni kërkon një version me akses të hapur përmes CrossRef (nëse mungon DOI), Unpaywall, OpenAIRE dhe një kërkim sipas titullit në Unpaywall.
- Fusha opsionale për një çelës API të CORE dhe një çelës API të Semantic Scholar.
- Eksport i rezultateve të filtruara në BibTeX, RIS ose CSV (një skedar i krijuar lokalisht në shfletues, pa kërkesa rrjeti). Lista e autorëve eksportohet siç e kthen burimi (disa burime e shkurtojnë listën), dhe fushat CSV që fillojnë me `=`, `+`, `-` ose `@` neutralizohen.
- Fusha "DOI / URL" pastron parashtesat (`doi:`, `https://doi.org/`) dhe shfaq një mesazh të qartë kur formati i DOI-t është i pavlefshëm.
- Tasti `/` e zhvendos fokusin te fusha e kërkimit; kërkimet e sesionit aktual sugjerohen (asgjë nuk ruhet).
- Një dritare "Kushtet ligjore dhe GDPR", e shfaqur në gjuhën e ndërfaqes: teksti rumun është origjinali; përkthimet në 7 gjuhët e tjera (11 seksione) janë automatike, nuk shtojnë asnjë klauzolë dhe **kanë nevojë për rishikim nga një specialist ligjor**.
- Përshkrimet e 42 burimeve (çipet, këshillat, titujt e seksioneve dhe kartat e portaleve) janë të disponueshme në të 8 gjuhët; përkthimet përveç RO dhe EN janë automatike dhe nuk janë verifikuar nga folës amtarë.
- **Zotero (5.1.0):** një buton "Zotero" (rezultate dhe bibliotekë) shkarkon listën si RIS, të cilin Zotero e importon (File → Import…). Çdo kartë rezultati mban gjithashtu metadata të padukshme COinS (`Z3988`), që Zotero Connector të mund t'i njohë artikujt në faqe. Lokalisht, pa rrjet. **Një push i drejtpërdrejtë te një Zotero në punë nuk është zbatuar dhe nuk do të zbatohet**: lidhësi lokal i Zotero dëgjon te `127.0.0.1:23119`, dhe CSP e faqes (`connect-src` e kufizuar te hostet API të listuar) ndalon lidhjen me të; lehtësimi i CSP-së për të lejuar localhost u shmang me qëllim (do ta dobësonte politikën për çdo vizitor, dhe nuk mund të testohej pa një Zotero të vërtetë). Përdorni shkarkimin RIS ose Zotero Connector në faqen e shënuar me COinS.
- **PDF falas në masë (5.1.0):** butoni "Free PDFs (Unpaywall)" kërkon, me kërkesën tuaj, deri në 25 rezultate të filtruara që kanë DOI por jo PDF (3 kërkesa njëkohësisht) dhe bashkëngjit vetëm një `url_for_pdf` të vërtetë nga Unpaywall. Kjo dërgon ato DOI te `api.unpaywall.org` (tashmë në listën e hosteve më sipër); asgjë nuk dërgohet nëse nuk shtypni butonin.

## Veçori të reja (4.1.0)

- **Renditje sipas rëndësisë** e rezultateve të filtruara në dritaren e rezultateve: kërkim lokal (BM25, tolerancë ndaj gabimeve të shtypit, diakritikët shpërfillen) mbi titujt dhe përmbledhjet e marra tashmë; përputhja e vjetër fjalë për fjalë mbetet. Nuk bën asnjë kërkesë rrjeti.
- **"Biblioteka ime"**: butona ruaj/hiq në çdo kartë; një dritare me kërkim në bibliotekë, eksport BibTeX / RIS / CSV dhe fshirje me dy hapa. Maksimumi 500 regjistrime, të ruajtura vetëm në këtë shfletues.
- Kopje rezervë `.fff.json` (moduli i përbashkët "fff-kit", lokal, pa rrjet): hapet nga dialogu që shfaqet kur klikoni versionin në fund të faqes (eksport, eksport i enkriptuar me fjalëkalim, import me konfirmim, fshirje e të dhënave të aplikacionit). Kopja përfshin bibliotekën dhe gjuhën e ndërfaqes.
- Tekstet e reja të bibliotekës janë në rumanisht, anglisht, frëngjisht, gjermanisht, spanjisht, portugalisht, italisht dhe hungarisht; **përkthimet nuk janë verifikuar nga folës amtarë.**

## Udhëzues përdorimi

1. Hapni faqen dhe zgjidhni gjuhën e ndërfaqes nga këndi i sipërm (RO, EN, FR, DE, ES, PT, IT, HU).
2. Zgjidhni një paravendosje (për shembull "Student / Doktorant") ose hapni "Burimet e aktivizuara" dhe shënoni vetë burimet që dëshironi.
3. Opsionalisht, ngushtoni sipas KATEGORISË dhe GJUHËS.
4. Shkruani termin në fushën e kërkimit dhe shtypni Enter ose butonin "SEARCH".
5. Në dritaren e rezultateve përdorni filtrat "Me PDF" / "Me DOI"; mbylleni me "Close" ose tastin Escape.
6. Për një artikull të njohur, ngjitni DOI-n ose URL-në në fushën "DOI / URL" dhe shtypni "Open Access" (ose "Unpaywall").
7. Për CORE dhe Semantic Scholar mund të futni çelësin API dhe të shtypni "Save" (çelësat janë opsionalë).

## Privatësia dhe rrjeti

- Lokalisht: gjuha e ndërfaqes ruhet në `localStorage` (`academisearch.lang`); biblioteka personale në `localStorage` (`academisearch.library`, maksimumi 500 regjistrime, nuk del nga shfletuesi); çelësat API të futur ruhen në `sessionStorage` dhe zhduken kur mbyllet skeda. Aplikacioni nuk përdor cookies.
- Rrjeti: aplikacioni NUK është jashtë linje. Me çdo kërkim, termi i kërkuar dërgohet te shërbimet e jashtme aktive, drejtpërdrejt nga shfletuesi: OpenAlex, CrossRef, CORE, Semantic Scholar, arXiv, Europe PMC (ebi.ac.uk), DOAJ, Zenodo, Open Library, Internet Archive, Project Gutenberg (gutendex.com). Me "Open Access" / "Unpaywall" kontaktohen CrossRef, Unpaywall dhe OpenAIRE.
- Proxy CORS (opt-in, e çaktivizuar si parazgjedhje): arXiv dhe Semantic Scholar pyeten drejtpërdrejt. Vetëm nëse shënoni shprehimisht "Allow the public proxy allorigins.win" (pranë fushave të çelësave API; vlen për kohëzgjatjen e skedës) dhe shfletuesi e bllokon kërkesën e drejtpërdrejtë (CORS), ajo kërkesë ridërgohet përmes `api.allorigins.win`, i cili mund të shohë URL-në e kërkesës (termin e kërkuar). Çelësat API nuk kalojnë kurrë nga proxy.
- Kërkesat te Unpaywall përfshijnë adresën e kontaktit të operatorit (`academisearch@alexio.tf`). OpenAlex e zëvendësoi "polite pool"-in me çelësa API falas në shkurt 2026 dhe shpërfill `mailto`: kërkesat bazë funksionojnë pa çelës, dhe mund të shtoni çelësin tuaj opsional nga fundi i faqes (ruhet vetëm në këtë shfletues).
- Portalet me lidhje të drejtpërdrejtë kontaktohen vetëm nëse e hapni lidhjen.
- Shkronjat/CDN: verifikuar gjatë auditimit (2026-10-10): nuk ka skripte, shkronja ose stile të ngarkuara nga një CDN; shkronjat janë të integruara, dhe politika CSP e faqes (`connect-src`; `script-src` me hash, pa `unsafe-inline`) i kufizon kërkesat te hostet më sipër.

## Ekzekutimi lokalisht / jashtë linje

Shkarkoni `index.html` dhe hapeni në një shfletues. Ndërfaqja niset lokalisht, por kërkimi kërkon lidhje interneti.

## Historia / Changelog

### 5.1.1 — 2026-10-27
- Vetëm dokumentacion: push-i i drejtpërdrejtë te një Zotero në punë dokumentohet si i pazbatuar (CSP ndalon lidhjen me `127.0.0.1:23119` dhe nuk u lehtësua). Pa ndryshim kodi.

### 5.1.0 — 2026-10-27
- Eksport te Zotero (RIS) dhe metadata të padukshme COinS në karta për Zotero Connector.
- Butoni "Free PDFs (Unpaywall)": kërkim në masë (maks. 25, me kërkesë) për rezultate me DOI dhe pa PDF.
- Të pranishme që nga 5.0.0 (rishikimi i kërkoi): deduplikim ndërmjet burimeve sipas DOI, buton Unpaywall për çdo kartë.
- Nuk u bë: push i drejtpërdrejtë te një Zotero në punë (kërkon testim me një Zotero të vërtetë).
- Test i ri: `tests/zotero-oa.test.mjs`.

### 5.0.0 — 2026-10-26

- **Dosje kërkimi** te Biblioteka ime: krijoni dosje (maks. 30), zhvendosni referenca mes tyre, shtoni një shënim personal te secila; ruajtjet e reja shkojnë te dosja aktive. Eksportoni një dosje si BibTeX/RIS/CSV ose **Markdown** (me shënime). Ruhet lokalisht.
- **Deduplikim ndërmjet burimeve**: i njëjti punim i kthyer nga disa API shfaqet një herë (sipas DOI ose, pa DOI, titull + vit + autori i parë); PDF/përmbledhja/DOI që mungojnë plotësohen nga burimet e tjera dhe karta tregon se ku tjetër u gjet.
- **Rrjeti i citimeve** (OpenAlex, me kërkesë): grafik i referencave dhe i punimeve që citojnë, me lista, totale dhe ruajtje në bibliotekë me një klikim. Mbulimi i OpenAlex është i paplotë, dhe ndërfaqja e thotë këtë.

### 4.3.12 — 2026-10-23
- Çelësat e ruajtjes tani mbajnë parashtesën e aplikacionit (`academisearch.lang`, `academisearch.library`); të dhënat ekzistuese (gjuha, biblioteka e ruajtur) migrohen automatikisht në nisje, dhe kopjet e vjetra `.fff.json` mund të importohen ende.
- fff-kit 1.2.0: korrigjuar ruajtja pa parashtesë

### 4.3.10 — 2026-10-22
- fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit

### 4.3.9 — 2026-10-22
- Aksesueshmëria: unazë e qartë fokusi në fushën kryesore të kërkimit dhe në fushat e DOI-t, çelësit API, bibliotekës dhe kërkimit të brendshëm (kontrast prej të paktën 3:1).

### 4.3.8 — 2026-10-22
- Objektivat e prekjes: butoni "Biblioteka ime" në fund të faqes tani është të paktën 28 px i lartë (korrigjim i specifikës së CSS).

### 4.3.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking

### 4.3.6 — 2026-10-22
- Status për çdo burim në dritaren e rezultateve: çdo burim API shfaq OK, rate limit, timeout ose blocked/CORS, plus një buton të dukshëm "Retry failed sources" me backoff (2 s, 4 s…).
- Cache i sesionit në memorie i rezultateve për burim dhe kërkesë (më pak gabime 429 në kërkime të përsëritura).
- Celular: asnjë tekst nën 12 px dhe objektiva prekjeje prej të paktën 24 px (WCAG 2.5.8).

### 4.3.5 — 2026-10-22
- Korrigjim përkthimi: përshkrimi (dhe emri) në panelin e transparencës tani ndjekin gjuhën e ndërfaqes.

### 4.3.4 — 2026-10-22
- Titulli i faqes, numëruesi "Searching…" dhe aria-label i kërkimit në bibliotekë tani ndjekin gjuhën e ndërfaqes.

### 19 tetor 2026 (v4.3.1–4.3.3)
- Përshkrimet e 42 burimeve dhe dritarja "Kushtet ligjore dhe GDPR" janë përkthyer në të 8 gjuhët (teksti ligjor rumun mbetet origjinali; përkthimet kanë nevojë për rishikim ligjor).
- Korrigjuar: dialogu "Biblioteka ime" nuk kishte ngjyrat e temës (teksti i palexueshëm në temën e errët); tani përdor variablat e temës.

### 18 tetor 2026 (v4.2.0)
- E re: një lidhje hyrëse `#q=<term>` (p.sh. nga Nota Zero) që vetëm plotëson paraprakisht fushën e kërkimit; kërkimi nuk niset vetë, dhe fragmenti hiqet nga adresa pas leximit.

### 18 tetor 2026 (v4.1.1)
- Burime që nuk mbeten më të kuqe/të bllokuara: arXiv (pa CORS) kalon automatikisht te parabotimet arXiv në OpenAlex; CORE pa çelës kalon te OpenAIRE, pastaj te depozitat OA në OpenAlex; Semantic Scholar riprovon pas një 429 dhe pastaj kalon te OpenAlex; Gutenberg ka një timeout prej 8 s dhe një rezervë te koleksioni Gutenberg në Archive.org.
- Çdo burim ka një timeout prej 30 s, dhe arsyeja e gabimit shfaqet si këshillë në çipin e kuq.

### 14 tetor 2026 (v4.1.0)
- Renditje lokale sipas rëndësisë në dritaren e rezultateve (FFF.search).
- "Biblioteka ime" (çelësi `localStorage` `academisearch.library`) me kërkim dhe eksport BibTeX/RIS/CSV.
- Kopje rezervë `.fff.json` përmes moduleve të përbashkëta (core, label, bundle, search); versioni shfaqet në fund të faqes.
- Teste të reja: `tests/fff-r8.test.mjs`.

### 12 tetor 2026 (v4.0.4)
- 4.0.4 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026 (v4.0.3)
- Korrigjuar butoni SEARCH që pritej në ekranet 360 px dhe zmadhuar objektivat e vegjël të prekjes (butona, filtra, kutiza).
- Tasti "/" e zhvendos fokusin te fusha e kërkimit; kërkimet e sesionit aktual shfaqen si sugjerime (vetëm në memorie, nuk ruhen).

### 11 tetor 2026 (v4.0.3)
- Siguria: të 34 atributet inline `on*` u zëvendësuan me një dërgues të deleguar (`data-act` + një listener i vetëm); politika CSP tani përdor `script-src` me hash, pa `'unsafe-inline'` për skriptet.
- Eksport BibTeX / RIS / CSV i rezultateve të filtruara; mesazhe në të 7 gjuhët.
- Validim dhe pastrim i fushës DOI, me një mesazh gabimi të aksesueshëm (`role="status"`).

### 11 tetor 2026 (v4.0.1)
- Aksesueshmëria: përmbajtja është mbështjellë në <main>, burimet tani janë elemente me rol të vlefshëm `checkbox` (axe: 0 shkelje).
- Paralajmërim për të drejtat e autorit u shtua te burimet 101books.club dhe Scribd Downloader (përshkrim/këshillë), duke sqaruar se nuk janë burime me akses të hapur.
- Versioni në dritaren "Kushtet ligjore" dhe data e përditësimit: 4.0.1, 11 tetor 2026.

## Licenca

MIT — shihni skedarin LICENSE

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

AcademiSearch është një mjet meta-kërkimi në një skedar të vetëm HTML mbi 42 burime akademike me akses të hapur (11 me rezultate të drejtpërdrejta API, 31 si portale me lidhje të drejtpërdrejtë), me ndërfaqe në 8 gjuhë. Nuk është jashtë linje: kërkimet shkojnë drejtpërdrejt nga shfletuesi te API-t e palëve të treta, dhe arXiv/Semantic Scholar mund të përdorin proxy CORS allorigins.win vetëm nëse shënoni shprehimisht një kuti opt-in (e çaktivizuar si parazgjedhje). Ruhen vetëm gjuha e ndërfaqes (localStorage) dhe çelësat opsionalë API (sessionStorage). Licenca MIT. Rezultatet e filtruara mund të eksportohen si BibTeX, RIS ose CSV (krijuar lokalisht).

Auditimi i raundit 2 (2026-10-11): proxy allorigins.win u bë opt-in. Auditim: 2026-10-10 — verifikuar kodi (kërkesat e rrjetit, escape i rezultateve të API-ve, proxy CORS: çelësat API dërgohen vetëm në header-in e drejtpërdrejtë, kurrë përmes proxy), aksesueshmëria (axe) dhe funksionimi (kërkim jashtë linje: gabimet e burimeve trajtohen). Shifra "42 burime" përputhet: 11 API + 31 portale.
