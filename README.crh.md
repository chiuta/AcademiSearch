# AcademiSearch

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 5.3.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** qıdırma içün internet kerek (menba API'leri)

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Bir HTML dosyasında birleşik akademik qıdırma motorı: 42 açıq irişimli menba, 8 arayüz tili.

**Canlı ilova:** https://chiuta.github.io/AcademiSearch/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

AcademiSearch – bir `index.html` dosyasından ibaret olğan ve bir qaç akademik menbanı (maqaleler, ögbasmalar, kitaplar, tezler, tedqiqat malümatları) bir vaqıtta soraklap, neticelerni ortaq pencerede köstergen ilovadır. Menbalarnıñ bir qısmı içün neticeler ap-aşıq API vastasınen alınır; qalğanları içün ilova şu portalnıñ qıdırma saifesine ap-aşıq bir bağlantı teklif etir. İlovadaki metinge köre 42 menba bar: API vastasınen canlı netice bergen 11 menba ve ap-aşıq bağlantılı 31 portal.

## İmkânlar

- 8 tilde arayüz: romen, ingliz, fransuz, alman, ispan, portugal, italyan, macar (RO / EN / FR / DE / ES / PT / IT / HU düymeleri).
- Qıdırma ögayarları: "Barlıq menbalar", "Talebe / Doktorant", "Tedqiqatçı / Ögretici heyet", "Kitaplar ve derslikler", "Romen menbaları", "Roman tilleri".
- Menbalarnı ayrı-ayrı işaretlemek içün "Faal menbalar" paneli.
- Kategoriyağa (Maqaleler, Ögbasma, Kitaplar, Tezler, Malümatlar) ve tilge (EN, RO, FR, DE, ES, PT, IT) köre süzgeçler.
- "PDF ile" ve "DOI ile" süzgeçli neticeler ve neticelerniñ ilerleyici yüklenüvi.
- "Open Access" ve "Unpaywall" düymeli "DOI / URL" sahası: ilova açıq irişimli nushanı CrossRef (DOI olmasa), Unpaywall, OpenAIRE vastasınen ve Unpaywall'da başlıq boyunca qıdırıp tapmağa tırışır.
- CORE API açarı ve Semantic Scholar API açarı içün ihtiyariy sahalar.
- Süzülgen neticelerniñ BibTeX, RIS yaki CSV olaraq çıqarılması (brauzerde yerli olaraq yaratılğan dosya, ağ soraları yoq). Müellifler cedveli menba qaytarğanı kibi çıqarıla (bazı menbalar cedvelni qısqartalar) ve `=`, `+`, `-` yaki `@` ile başlağan CSV sahaları zararsızlaştırıla.
- "DOI / URL" sahası ögekilerni (`doi:`, `https://doi.org/`) temizley ve DOI formatı yaramsız olğanda añlaşılır bir haber köstere.
- `/` tuşı diqqatni qıdırma sahasına keçire; cari seansnıñ qıdırmaları teklif etilir (hiç bir şey saqlanmay).
- Arayüz tilinde köstergen "Qanuniy şartlar ve GDPR" penceresi: romen metni asıldır; qalğan 7 tilge tercümeler (11 bölüm) avtomatikdir, hiç bir ğayrı madde qoşmaylar ve **qanuniy mutahassıs tarafından közden keçirilmesi kerek**.
- 42 menbanıñ tasvirleri (etiketler, ipuçları, bölüm başlıqları ve portal kartaları) 8 tilniñ barısında mevcuttır; RO ve EN'den başqa tercümeler avtomatikdir ve ana til sahiplerince tasdıqlanmağan.
- **Zotero (5.1.0):** "Zotero" düymesi (neticeler ve kitaphane) cedvelni Zotero'nıñ ithal etken RIS olaraq yükler (File → Import…). Er netice kartası ayrıca körünmez COinS metadatasını (`Z3988`) taşıy, bunıñ içün Zotero Connector saifedeki elementlerni tanıy bile. Yerli, ağsız. **Çalışqan Zotero'ğa ap-aşıq yollama icra etilmegen ve etilmeycek**: Zotero'nıñ yerli bağlayıcısı `127.0.0.1:23119` üzerinde dinley, saifeniñ CSP'si ise (`connect-src` kösterilgen API hostları ile sıñırlı) oña bağlanmanı yasaq ete; CSP'ni localhost'qa izin berecek kibi yumuşatmaq bilerek yapılmadı (bu er ziyaretçi içün siyasetni zayıflatır edi ve aqiqiy Zotero olmadan sınalamazdı). Onıñ yerine RIS yüklemesini yaki COinS işaretli saifede Zotero Connector'nı qullanıñız.
- **Toplu bedava PDF'ler (5.1.0):** "Free PDFs (Unpaywall)" düymesi, talap üzerine, DOI'si olğan amma PDF'si olmağan 25'ke qadar süzülgen neticeni (bir vaqıtta 3 sora) soraklay ve yalıñız Unpaywall'dan aqiqiy `url_for_pdf` qoşa. Bu, şu DOI'lerni `api.unpaywall.org` adresine yollay (yuqarıdaki host cedvelinde evelden bar); düymege basmağanıñızğa qadar hiç bir şey yollanmay.

## Yañı imkânlar (4.1.0)

- Netice penceresinde süzülgen neticelerniñ **ehemiyetke köre tizilüvi**: evelden alınğan başlıqlar ve hulâsalar üzerinde yerli qıdırma (BM25, yazım hatalarına tahammül, diakritikler esapqa alınmay); eski lafzıy eşleştirme qala. Ağ soraları yapmay.
- **"Kitaphanem"**: er kartada saqla/çıqar düymeleri; kitaphanede qıdırma, BibTeX / RIS / CSV çıqarma ve eki basamaqlı silme penceresi. Eñ çoq 500 yazı, yalıñız bu brauzerde saqlana.
- `.fff.json` yedek nushası (ortaq "fff-kit" modulü, yerli, ağsız): saife tübündeki versiyağa tıqlağanda çıqqan diyalogdan açıla (çıqarma, parol ile şifrelengen çıqarma, tasdıq ile ithal etme, ilova malümatlarınıñ silinüvi). Nusha kitaphaneni ve arayüz tilini ihtiva ete.
- Yañı kitaphane metinleri romen, ingliz, fransuz, alman, ispan, portugal, italyan ve macar tillerindedir; **tercümeler ana til sahiplerince tasdıqlanmağan.**

## Qullanıcı rehberi

1. Saifeni açıñız ve arayüz tilini yuqarı burçtan saylañız (RO, EN, FR, DE, ES, PT, IT, HU).
2. Ögayar saylañız (meselâ "Talebe / Doktorant") yaki "Faal menbalar"nı açıp istegen menbalarıñıznı qolnen işaretleñiz.
3. İhtiyariy olaraq KATEGORİYA ve TİL boyunca daraltıñız.
4. Terminni qıdırma sahasına yazıñız ve Enter yaki "SEARCH" düymesine basıñız.
5. Netice penceresinde "PDF ile" / "DOI ile" süzgeçlerini qullanıñız; "Yap" ile yaki Escape tuşı ile yapıñız.
6. Belli maqale içün DOI yaki URL'ni "DOI / URL" sahasına yapıştırıñız ve "Open Access"qa (yaki "Unpaywall"ğa) basıñız.
7. CORE ve Semantic Scholar içün API açarını kirsetip "Saqla"ğa basabilesiñiz (açarlar ihtiyariydir).

## Mahremiyet ve ağ

- Yerli: arayüz tili `localStorage`'da saqlana (`academisearch.lang`); şahsiy kitaphane `localStorage`'da (`academisearch.library`, eñ çoq 500 yazı, brauzerden çıqmay); kirsetilgen API açarları `sessionStorage`'da saqlana ve sekme yapılğanda yoq ola. İlova cookie qullanmay.
- Ağ: ilova OFLAYN DEĞİL. Er qıdırma ile qıdırılğan termin brauzerden ap-aşıq faal haricî hızmetlerge yollana: OpenAlex, CrossRef, CORE, Semantic Scholar, arXiv, Europe PMC (ebi.ac.uk), DOAJ, Zenodo, Open Library, Internet Archive, Project Gutenberg (gutendex.com). "Open Access" / "Unpaywall" ile CrossRef, Unpaywall ve OpenAIRE'ge murace etile.
- CORS proksisi (ihtiyariy, kendiliginden ögayarlı kapalı): arXiv ve Semantic Scholar ap-aşıq soraklana. Yalıñız "allorigins.win ümumiy proksisine izin ber" nı açıq-aşikâr işaretlesiñiz (API açarı sahalarınıñ yanında; sekmeniñ ömrü müddetince keçerli) ve brauzer ap-aşıq soranı mane etse (CORS), o sora sorağıñ URL'sini (qıdırılğan terminni) körebilgen `api.allorigins.win` vastasınen tekrar yollana. API açarları proksi arqalı asla keçmey.
- Unpaywall'ğa soralar operatornıñ aloqa adresini (`academisearch@alexio.tf`) ihtiva ete. OpenAlex 2026 senesi fevralde "polite pool"nı bedava API açarlarına almaştırdı ve `mailto`nı esapqa almay: esas soralar açarsız çalışa ve saife tübünden öz ihtiyariy açarıñıznı qoşabilesiñiz (yalıñız bu brauzerde saqlana).
- Ap-aşıq bağlantılı portallarğa yalıñız bağlantını açsañız murace etile.
- Şriftler/CDN: denetimde tasdıqlandı (2026-10-10): CDN'den yüklengen skript, şrift yaki üslüp yoq; şriftler içine yerleştirilgen ve saifeniñ CSP siyaseti (`connect-src`; hash ile `script-src`, `unsafe-inline` yoq) soralarnı yuqarıdaki hostlar ile sıñırlay.

## Yerli çalıştırma / oflayn

`index.html` dosyasını yükleñiz ve brauzerde açıñız. Arayüz yerli olaraq başlay, amma qıdırma içün internet bağlantısı kerek.

## Tarih / Deñişiklik jurnalı

### 5.1.1 — 2026-10-27
- Yalıñız belgeleme: çalışqan Zotero'ğa ap-aşıq yollama icra etilmegen olaraq belgelendi (CSP `127.0.0.1:23119` adresine bağlanmanı yasaq ete ve yumuşatılmadı). Kod deñişikligi yoq.

### 5.1.0 — 2026-10-27
- Zotero'ğa çıqarma (RIS) ve Zotero Connector içün kartalarda körünmez COinS metadatası.
- "Free PDFs (Unpaywall)" düymesi: DOI'si olğan ve PDF'si olmağan neticeler içün toplu soraklama (eñ çoq 25, talap üzerine).
- 5.0.0'dan berli evelden bar (tenqit olarnı istegen edi): menbalar arası DOI boyunca tekrarlarnı çıqarma, er kartada Unpaywall düymesi.
- Yapılmadı: çalışqan Zotero'ğa ap-aşıq yollama (aqiqiy Zotero ile sınalması kerek).
- Yañı sınav: `tests/zotero-oa.test.mjs`.

### 5.0.0 — 2026-10-26

- "Kitaphanem"de **tedqiqat papkaları**: papka yaratma (eñ çoq 30), mıraacaatlarnı olar arasında taşıma, er birine şahsiy not qoşma; yañı saqlamalar faal papkağa kete. Papkanı BibTeX/RIS/CSV yaki **Markdown** (notlar ile) olaraq çıqarma. Yerli olaraq saqlana.
- **Menbalar arası tekrarlarnı çıqarma**: bir qaç API qaytarğan aynı eser bir kere kösterile (DOI boyunca yaki DOI olmasa, başlıq + yıl + birinci müellif boyunca); eksik PDF/hulâsa/DOI başqa menbalardan toldurıla ve karta başqa yerde de nerede tapılğanını köstere.
- **Atıf ağı** (OpenAlex, talap üzerine): mıraacaatlar ve atıf yapqan eserler grafiği; cedveller, jemileri ve bir tıqlama ile kitaphaneğe saqlama ile. OpenAlex qaplaması tamam degildir ve arayüz bunı bildire.

### 4.3.12 — 2026-10-23
- Saqlama açarları endi ilova ögekisini taşıy (`academisearch.lang`, `academisearch.library`); mevcut malümatlar (til, saqlanğan kitaphane) başlanğıçta avtomatik köçürile ve eski `.fff.json` nushaları evelkisi kibi ithal etilebile.
- fff-kit 1.2.0: ögekisiz saqlama tüzetildi

### 4.3.10 — 2026-10-22
- fff-kit 1.1.4: tuş hedefleri ve eñ az metin ölçüsi

### 4.3.9 — 2026-10-22
- Irişilebilirlik: esas qıdırma sahasında ve DOI, API açarı, kitaphane ve içki qıdırma sahalarında añlaşılır diqqat halqası (eñ az 3:1 qontrast).

### 4.3.8 — 2026-10-22
- Tuş hedefleri: saife tübündeki "Kitaphanem" düymesi endi eñ az 28 px yüksekliktedir (CSS hususiyet tüzetmesi).

### 4.3.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 tekrar, clickjacking'ge qarşı qorçalav

### 4.3.6 — 2026-10-22
- Netice penceresinde menba başına vaziyet: er API menbası OK, tezlik sıñırı, vaqıt aşımı yaki bloklandı/CORS köstere, ayrıca keri çekilme ile (2 san., 4 san.…) körünüp turğan "Muvaffaqiyetsiz menbalarnı tekrarla" düymesi.
- Menba ve sora başına memoriyada seans netice keşi (tekrarlanğan qıdırmalarda 429 hataları azrasıdır).
- Mobil: 12 px'ten kiçik metin yoq ve tuş hedefleri eñ az 24 px (WCAG 2.5.8).

### 4.3.5 — 2026-10-22
- Tercüme tüzetmesi: şeffaflıq panelindeki tasvir (ve ad) endi arayüz tilini taqip ete.

### 4.3.4 — 2026-10-22
- Saife başlığı, "Qıdırıla…" sayğıcı ve kitaphane qıdırmasınıñ aria-label'i endi arayüz tilini taqip ete.

### 2026 senesi 19 oktyabr (v4.3.1–4.3.3)
- 42 menbanıñ tasvirleri ve "Qanuniy şartlar ve GDPR" penceresi 8 tilniñ barısına tercüme etildi (romen qanuniy metni asıl olaraq qala; tercümeler qanuniy közden keçirüv talap ete).
- Tüzetildi: "Kitaphanem" diyalogında tema renkleri yoq edi (qara temada metin oqulmay edi); endi tema deñişkenlerini qullana.

### 2026 senesi 18 oktyabr (v4.2.0)
- Yañı: yalıñız qıdırma sahasını ögünden toldurğan `#q=<term>` kirişi bağlantısı (meselâ Nota Zero'dan); qıdırma kendiliginden başlamay ve fragment oqulğandan soñ adresten çıqarıla.

### 2026 senesi 18 oktyabr (v4.1.1)
- Endi qırmızı/bloklı qalmağan menbalar: arXiv (CORS olmadan) avtomatik OpenAlex'teki arXiv ögbasmalarına keçe; açarsız CORE OpenAIRE'ge, soñra OpenAlex'teki OA repozitoriylerine keçe; Semantic Scholar 429'dan soñ tekrar deney ve soñra OpenAlex'ke keçe; Gutenberg'niñ 8 san. vaqıt aşımı ve Archive.org'daki Gutenberg kolleksiyasına ihtiyat keçişi bar.
- Er menbanıñ 30 san. vaqıt aşımı bar ve hata sebebi qırmızı etiketniñ üstünde ipucu olaraq körüne.

### 2026 senesi 14 oktyabr (v4.1.0)
- Netice penceresinde ehemiyetke köre yerli tizilüv (FFF.search).
- Qıdırma ve BibTeX/RIS/CSV çıqarma ile "Kitaphanem" (`localStorage` açarı `academisearch.library`).
- Ortaq modüller (core, label, bundle, search) vastasınen `.fff.json` yedek nushası; versiya saife tübünde köstere.
- Yañı sınavlar: `tests/fff-r8.test.mjs`.

### 2026 senesi 12 oktyabr (v4.0.4)
- 4.0.4 — 2026-10-12: versiya ve soñki yañartma tarihi ilovada köstere

### 2026 senesi 11 oktyabr (v4.0.3)
- SEARCH düymesiniñ 360 px ekranlarda kesilüvi tüzetildi ve kiçik tuş hedefleri (düymeler, süzgeçler, qutular) büyütildi.
- "/" tuşı diqqatni qıdırma sahasına keçire; cari seansnıñ qıdırmaları teklif olaraq çıqa (yalıñız memoriyada, saqlanmay).

### 2026 senesi 11 oktyabr (v4.0.3)
- Emniyet: bütün 34 satır içi `on*` atributı vekâlet berilgen dağıtıcı ile (`data-act` + bir tek dinleyici) almaştırıldı; CSP siyaseti endi skriptler içün `'unsafe-inline'` olmadan, hash ile `script-src` qullana.
- Süzülgen neticelerniñ BibTeX / RIS / CSV çıqarılması; haberler 7 tilniñ barısında.
- DOI sahasınıñ tekşerilüvi ve temizlenüvi, irişilebilir hata haberi ile (`role="status"`).

### 2026 senesi 11 oktyabr (v4.0.1)
- Irişilebilirlik: mazmun <main> ile sarıldı, menbalar endi yaramlı `checkbox` rolü olğan elementlerdir (axe: 0 bozuv).
- 101books.club ve Scribd Downloader menbalarına müellif aqqı haqqında ihtar qoşuldı (tasvir/ipucu), olarnıñ açıq irişimli menbalar olmağanı añlaşıla.
- "Qanuniy şartlar" penceresindeki versiya ve yañartma tarihi: 4.0.1, 2026 senesi 11 oktyabr.

## Lisenziya

MIT — LICENSE dosyasına bakıñız

## Müellif

Alexio — Alexandru-Ionuț Chiuță, aloqa: alexio@trom.tf

## Qısqa mazmun

AcademiSearch – 42 açıq irişimli akademik menba üzerinde (11'i canlı API neticeli, 31'i ap-aşıq bağlantılı portal olaraq) 8 tilli arayüzli, bir dosyalıq HTML meta-qıdırma vasıtasıdır. Oflayn degildir: qıdırmalar brauzerden ap-aşıq üçünci taraf API'lerge kete ve arXiv/Semantic Scholar allorigins.win CORS proksisini yalıñız ihtiyariy bir işaret qutusını (kendiliginden ögayarlı kapalı) açıq-aşikâr işaretlesiñiz qullanabile. Yalıñız arayüz tili (localStorage) ve ihtiyariy API açarları (sessionStorage) saqlana. MIT lisenziyası. Süzülgen neticeler BibTeX, RIS yaki CSV olaraq çıqarıla bile (yerli olaraq yaratıla).

2-nci devre denetimi (2026-10-11): allorigins.win proksisi ihtiyariy oldı. Denetim: 2026-10-10 — kod (ağ soraları, API neticelerini qaçışlama, CORS proksisi: API açarları yalıñız ap-aşıq başlıqta yollana, proksi arqalı asla keçmey), irişilebilirlik (axe) ve çalışuv (oflayn qıdırma: menba hataları işlene) tasdıqlandı. "42 menba" rağamı doğru kele: 11 API + 31 portal.
