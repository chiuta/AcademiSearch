# AcademiSearch

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 5.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** arama için internet gerekir (kaynak API'leri)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tek bir HTML dosyasında birleşik bir akademik arama motoru: 42 açık erişimli kaynak, 8 arayüz dili.

**Canlı uygulama:** https://chiuta.github.io/AcademiSearch/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

AcademiSearch, tek bir `index.html` dosyasından oluşan ve birden çok akademik kaynağı (makaleler, ön baskılar, kitaplar, tezler, araştırma verileri) aynı anda sorgulayıp sonuçları ortak bir pencerede gösteren bir uygulamadır. Kaynakların bir kısmı için sonuçlar doğrudan bir API üzerinden alınır; geri kalanı için uygulama, ilgili portalın arama sayfasına doğrudan bir bağlantı sunar. Uygulamadaki metne göre 42 kaynak vardır: bir API aracılığıyla canlı sonuç veren 11 kaynak ve doğrudan bağlantılı 31 portal.

## Özellikler

- 8 dilde arayüz: Romence, İngilizce, Fransızca, Almanca, İspanyolca, Portekizce, İtalyanca, Macarca (RO / EN / FR / DE / ES / PT / IT / HU düğmeleri).
- Arama ön ayarları: "Tüm kaynaklar", "Öğrenci / Doktora adayı", "Araştırmacı / Öğretim elemanı", "Kitaplar ve ders kitapları", "Romen kaynakları", "Latin kökenli diller".
- Kaynakların tek tek işaretlenebildiği bir "Etkin kaynaklar" paneli.
- Kategoriye (Makaleler, Ön baskı, Kitaplar, Tezler, Veriler) ve dile (EN, RO, FR, DE, ES, PT, IT) göre filtreler.
- "PDF'li" ve "DOI'li" filtreleri ve sonuçların aşamalı yüklenmesi olan sonuçlar.
- "Open Access" ve "Unpaywall" düğmeleri olan bir "DOI / URL" alanı: uygulama açık erişimli bir sürümü CrossRef (DOI eksikse), Unpaywall, OpenAIRE ve Unpaywall'da başlıkla arama yoluyla bulmaya çalışır.
- CORE API anahtarı ve Semantic Scholar API anahtarı için isteğe bağlı alanlar.
- Filtrelenmiş sonuçların BibTeX, RIS veya CSV olarak dışa aktarımı (tarayıcıda yerel olarak oluşturulan bir dosya, ağ isteği yapılmaz). Yazar listesi kaynağın döndürdüğü şekilde dışa aktarılır (bazı kaynaklar listeyi keser) ve `=`, `+`, `-` veya `@` ile başlayan CSV alanları etkisiz hale getirilir.
- "DOI / URL" alanı önekleri (`doi:`, `https://doi.org/`) temizler ve DOI biçimi geçersiz olduğunda açık bir ileti gösterir.
- `/` tuşu odağı arama alanına taşır; geçerli oturumdaki aramalar önerilir (hiçbir şey kaydedilmez).
- Arayüz dilinde gösterilen bir "Yasal koşullar ve GDPR" penceresi: Romence metin asıldır; diğer 7 dile çeviriler (11 bölüm) otomatiktir, hiçbir hüküm eklemez ve **bir hukuk uzmanı tarafından gözden geçirilmesi gerekir**.
- 42 kaynağın açıklamaları (etiketler, ipuçları, bölüm başlıkları ve portal kartları) 8 dilin hepsinde mevcuttur; RO ve EN dışındaki çeviriler otomatiktir ve ana dil konuşurlarınca doğrulanmamıştır.
- **Zotero (5.1.0):** bir "Zotero" düğmesi (sonuçlar ve kitaplık) listeyi, Zotero'nun içe aktardığı RIS olarak indirir (File → Import…). Her sonuç kartı ayrıca görünmez COinS üstverisi (`Z3988`) taşır, böylece Zotero Connector sayfadaki öğeleri tanıyabilir. Yerel, ağsız. **Çalışan bir Zotero'ya doğrudan gönderim uygulanmamıştır ve uygulanmayacaktır**: Zotero'nun yerel bağlayıcısı `127.0.0.1:23119` üzerinde dinler ve sayfanın CSP'si (`connect-src` listelenen API konaklarıyla sınırlıdır) buna bağlanmayı yasaklar; CSP'yi localhost'a izin verecek şekilde gevşetmek bilinçli olarak yapılmadı (bu, her ziyaretçi için ilkeyi zayıflatırdı ve gerçek bir Zotero olmadan sınanamazdı). Bunun yerine RIS indirmesini veya COinS işaretli sayfada Zotero Connector'ı kullanın.
- **Toplu ücretsiz PDF'ler (5.1.0):** "Free PDFs (Unpaywall)" düğmesi, istek üzerine, DOI'si olan ama PDF'si olmayan en fazla 25 filtrelenmiş sonucu (aynı anda 3 istek) sorgular ve yalnızca Unpaywall'dan gelen gerçek bir `url_for_pdf` ekler. Bu, söz konusu DOI'leri `api.unpaywall.org` adresine gönderir (yukarıdaki konak listesinde zaten vardır); düğmeye basmadıkça hiçbir şey gönderilmez.

## Yeni özellikler (4.1.0)

- Sonuçlar penceresinde filtrelenmiş sonuçların **alaka düzeyine göre sıralanması**: halihazırda alınmış başlıklar ve özetler üzerinde yerel arama (BM25, yazım hatası toleransı, aksanlar yok sayılır); eski birebir eşleştirme kalır. Ağ isteği yapmaz.
- **"Kitaplığım"**: her kartta kaydet/kaldır düğmeleri; kitaplıkta arama, BibTeX / RIS / CSV dışa aktarımı ve iki adımlı silme olan bir pencere. En fazla 500 kayıt, yalnızca bu tarayıcıda tutulur.
- `.fff.json` yedek kopyası (ortak "fff-kit" modülü, yerel, ağsız): sayfa altındaki sürüme tıkladığınızda açılan iletişim kutusundan açılır (dışa aktarma, parolayla şifrelenmiş dışa aktarma, onayla içe aktarma, uygulama verilerinin silinmesi). Kopya, kitaplığı ve arayüz dilini içerir.
- Yeni kitaplık metinleri Romence, İngilizce, Fransızca, Almanca, İspanyolca, Portekizce, İtalyanca ve Macarca olarak sunulur; **çeviriler ana dil konuşurlarınca doğrulanmamıştır.**

## Kullanım kılavuzu

1. Sayfayı açın ve arayüz dilini üst köşeden seçin (RO, EN, FR, DE, ES, PT, IT, HU).
2. Bir ön ayar seçin (örneğin "Öğrenci / Doktora adayı") veya "Etkin kaynaklar"ı açıp istediğiniz kaynakları elle işaretleyin.
3. İsteğe bağlı olarak KATEGORİ ve DİL ile daraltın.
4. Terimi arama alanına yazın ve Enter'a veya "SEARCH" düğmesine basın.
5. Sonuçlar penceresinde "PDF'li" / "DOI'li" filtrelerini kullanın; "Kapat" ile veya Escape tuşuyla kapatın.
6. Bilinen bir makale için DOI'yi veya URL'yi "DOI / URL" alanına yapıştırın ve "Open Access"e (veya "Unpaywall"a) basın.
7. CORE ve Semantic Scholar için API anahtarını girip "Kaydet"e basabilirsiniz (anahtarlar isteğe bağlıdır).

## Gizlilik ve ağ

- Yerel: arayüz dili `localStorage` içinde tutulur (`academisearch.lang`); kişisel kitaplık `localStorage` içinde (`academisearch.library`, en fazla 500 kayıt, tarayıcıdan çıkmaz); girilen API anahtarları `sessionStorage` içinde tutulur ve sekme kapatıldığında silinir. Uygulama çerez kullanmaz.
- Ağ: uygulama ÇEVRİMDIŞI DEĞİLDİR. Her aramada aranan terim, doğrudan tarayıcıdan etkin harici hizmetlere gönderilir: OpenAlex, CrossRef, CORE, Semantic Scholar, arXiv, Europe PMC (ebi.ac.uk), DOAJ, Zenodo, Open Library, Internet Archive, Project Gutenberg (gutendex.com). "Open Access" / "Unpaywall" ile CrossRef, Unpaywall ve OpenAIRE'ye başvurulur.
- CORS vekili (isteğe bağlı, varsayılan olarak kapalı): arXiv ve Semantic Scholar doğrudan sorgulanır. Yalnızca "Genel vekil allorigins.win'e izin ver" seçeneğini açıkça işaretlerseniz (API anahtarı alanlarının yanında; sekmenin ömrü boyunca geçerli) ve tarayıcı doğrudan isteği engellerse (CORS), o istek sorgu URL'sini (aranan terimi) görebilen `api.allorigins.win` üzerinden yeniden gönderilir. API anahtarları vekilden asla geçmez.
- Unpaywall'a yapılan istekler işletmecinin iletişim adresini (`academisearch@alexio.tf`) içerir. OpenAlex, Şubat 2026'da "polite pool" uygulamasını ücretsiz API anahtarlarıyla değiştirdi ve `mailto`yu yok sayar: temel sorgular anahtarsız çalışır ve sayfa altından kendi isteğe bağlı anahtarınızı ekleyebilirsiniz (yalnızca bu tarayıcıda tutulur).
- Doğrudan bağlantılı portallara yalnızca bağlantıyı açarsanız başvurulur.
- Yazı tipleri/CDN: denetimde doğrulandı (2026-10-10): bir CDN'den yüklenen betik, yazı tipi veya stil yoktur; yazı tipleri gömülüdür ve sayfanın CSP ilkesi (`connect-src`; karma değerli `script-src`, `unsafe-inline` yok) istekleri yukarıdaki konaklarla sınırlar.

## Yerel olarak çalıştırma / çevrimdışı

`index.html` dosyasını indirin ve bir tarayıcıda açın. Arayüz yerel olarak başlar, ancak arama için internet bağlantısı gerekir.

## Geçmiş / Değişiklik günlüğü

### 5.1.1 — 2026-10-27
- Yalnızca belgelendirme: çalışan bir Zotero'ya doğrudan gönderim, uygulanmamış olarak belgelendi (CSP, `127.0.0.1:23119` adresine bağlanmayı yasaklar ve gevşetilmedi). Kod değişikliği yok.

### 5.1.0 — 2026-10-27
- Zotero dışa aktarımı (RIS) ve Zotero Connector için kartlarda görünmez COinS üstverisi.
- "Free PDFs (Unpaywall)" düğmesi: DOI'si olan ve PDF'si olmayan sonuçlar için toplu sorgu (en fazla 25, istek üzerine).
- 5.0.0'dan beri zaten mevcut (inceleme bunları istemişti): kaynaklar arası DOI ile tekilleştirme, kart başına Unpaywall düğmesi.
- Yapılmadı: çalışan bir Zotero'ya doğrudan gönderim (gerçek bir Zotero ile sınanması gerekir).
- Yeni test: `tests/zotero-oa.test.mjs`.

### 5.0.0 — 2026-10-26

- Kitaplığım'da **araştırma klasörleri**: klasör oluşturma (en fazla 30), kaynakçaları aralarında taşıma, her birine kişisel not ekleme; yeni kayıtlar etkin klasöre gider. Bir klasörü BibTeX/RIS/CSV veya **Markdown** (notlarla) olarak dışa aktarma. Yerel olarak saklanır.
- **Kaynaklar arası tekilleştirme**: birkaç API'nin döndürdüğü aynı eser bir kez gösterilir (DOI'ye göre veya DOI yoksa başlık + yıl + ilk yazara göre); eksik PDF/özet/DOI diğer kaynaklardan tamamlanır ve kart, başka nerede bulunduğunu gösterir.
- **Atıf ağı** (OpenAlex, istek üzerine): kaynakçaların ve atıf yapan eserlerin grafiği; listeler, toplamlar ve tek tıkla kitaplığa kaydetme ile. OpenAlex kapsamı eksiktir ve arayüz bunu belirtir.

### 4.3.12 — 2026-10-23
- Depolama anahtarları artık uygulama önekini taşır (`academisearch.lang`, `academisearch.library`); mevcut veriler (dil, kayıtlı kitaplık) açılışta otomatik olarak taşınır ve eski `.fff.json` kopyaları hâlâ içe aktarılabilir.
- fff-kit 1.2.0: önekisiz depolama düzeltildi

### 4.3.10 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu

### 4.3.9 — 2026-10-22
- Erişilebilirlik: ana arama alanında ve DOI, API anahtarı, kitaplık ve dahili arama alanlarında belirgin odak halkası (en az 3:1 karşıtlık).

### 4.3.8 — 2026-10-22
- Dokunma hedefleri: sayfa altındaki "Kitaplığım" düğmesi artık en az 28 px yüksekliğindedir (CSS özgüllük düzeltmesi).

### 4.3.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama kaçırma (clickjacking) koruması

### 4.3.6 — 2026-10-22
- Sonuçlar penceresinde kaynak başına durum: her API kaynağı OK, hız sınırı, zaman aşımı veya engellendi/CORS gösterir; ayrıca geri çekilmeli (2 sn, 4 sn…) görünür bir "Başarısız kaynakları yeniden dene" düğmesi.
- Kaynak ve sorgu başına bellek içi oturum sonuç önbelleği (yinelenen aramalarda daha az 429 hatası).
- Mobil: 12 px'in altında metin yok ve dokunma hedefleri en az 24 px (WCAG 2.5.8).

### 4.3.5 — 2026-10-22
- Çeviri düzeltmesi: şeffaflık panelindeki açıklama (ve ad) artık arayüz dilini izler.

### 4.3.4 — 2026-10-22
- Sayfa başlığı, "Aranıyor…" sayacı ve kitaplık araması aria-label'ı artık arayüz dilini izler.

### 19 Ekim 2026 (v4.3.1–4.3.3)
- 42 kaynağın açıklamaları ve "Yasal koşullar ve GDPR" penceresi 8 dilin hepsine çevrildi (Romence yasal metin asıl olarak kalır; çevirilerin hukuki incelemesi gerekir).
- Düzeltildi: "Kitaplığım" iletişim kutusunda tema renkleri yoktu (koyu temada metin okunamıyordu); artık tema değişkenlerini kullanıyor.

### 18 Ekim 2026 (v4.2.0)
- Yeni: yalnızca arama alanını önceden dolduran bir giriş bağlantısı `#q=<term>` (örneğin Nota Zero'dan); arama kendiliğinden başlamaz ve parça, okunduktan sonra adresten kaldırılır.

### 18 Ekim 2026 (v4.1.1)
- Artık kırmızı/engelli kalmayan kaynaklar: arXiv (CORS'suz) otomatik olarak OpenAlex'teki arXiv ön baskılarına geçer; anahtarsız CORE, OpenAIRE'ye, sonra OpenAlex'teki OA depolarına geçer; Semantic Scholar 429'dan sonra yeniden dener ve ardından OpenAlex'e geçer; Gutenberg'in 8 sn zaman aşımı ve Archive.org'daki Gutenberg koleksiyonuna yedek geçişi vardır.
- Her kaynağın 30 sn zaman aşımı vardır ve hata nedeni kırmızı etiketin üzerinde ipucu olarak görünür.

### 14 Ekim 2026 (v4.1.0)
- Sonuçlar penceresinde alaka düzeyine göre yerel sıralama (FFF.search).
- Arama ve BibTeX/RIS/CSV dışa aktarımı olan "Kitaplığım" (`localStorage` anahtarı `academisearch.library`).
- Ortak modüller (core, label, bundle, search) aracılığıyla `.fff.json` yedek kopyası; sürüm sayfa altında gösterilir.
- Yeni testler: `tests/fff-r8.test.mjs`.

### 12 Ekim 2026 (v4.0.4)
- 4.0.4 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026 (v4.0.3)
- SEARCH düğmesinin 360 px ekranlarda kesilmesi düzeltildi ve küçük dokunma hedefleri (düğmeler, filtreler, kutular) büyütüldü.
- "/" tuşu odağı arama alanına taşır; geçerli oturumdaki aramalar öneri olarak görünür (yalnızca bellekte, kaydedilmez).

### 11 Ekim 2026 (v4.0.3)
- Güvenlik: tüm 34 satır içi `on*` özniteliği yetkilendirilmiş bir dağıtıcıyla (`data-act` + tek dinleyici) değiştirildi; CSP ilkesi artık betikler için `'unsafe-inline'` olmadan, karma değerli `script-src` kullanır.
- Filtrelenmiş sonuçların BibTeX / RIS / CSV dışa aktarımı; iletiler 7 dilin hepsinde.
- DOI alanının doğrulanması ve temizlenmesi, erişilebilir bir hata iletisiyle (`role="status"`).

### 11 Ekim 2026 (v4.0.1)
- Erişilebilirlik: içerik <main> içine alındı, kaynaklar artık geçerli `checkbox` rolüne sahip öğelerdir (axe: 0 ihlal).
- 101books.club ve Scribd Downloader kaynaklarına telif hakkı uyarısı eklendi (açıklama/ipucu); bunların açık erişimli kaynaklar olmadığı açıkça belirtildi.
- "Yasal koşullar" penceresindeki sürüm ve güncelleme tarihi: 4.0.1, 11 Ekim 2026.

## Lisans

MIT — LICENSE dosyasına bakın

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

AcademiSearch, 42 açık erişimli akademik kaynak üzerinde (11'i canlı API sonuçlu, 31'i doğrudan bağlantılı portal olarak) 8 dilli arayüze sahip, tek dosyalık bir HTML üst arama aracıdır. Çevrimdışı değildir: aramalar doğrudan tarayıcıdan üçüncü taraf API'lere gider ve arXiv/Semantic Scholar yalnızca açıkça isteğe bağlı bir onay kutusunu (varsayılan olarak kapalı) işaretlerseniz allorigins.win CORS vekilini kullanabilir. Yalnızca arayüz dili (localStorage) ve isteğe bağlı API anahtarları (sessionStorage) saklanır. MIT lisansı. Filtrelenmiş sonuçlar BibTeX, RIS veya CSV olarak dışa aktarılabilir (yerel olarak oluşturulur).

2. tur denetimi (2026-10-11): allorigins.win vekili isteğe bağlı oldu. Denetim: 2026-10-10 — kod (ağ istekleri, API sonuçlarının kaçışlanması, CORS vekili: API anahtarları yalnızca doğrudan üstbilgide gönderilir, vekilden asla geçmez), erişilebilirlik (axe) ve çalışma (çevrimdışı arama: kaynak hataları ele alınır) doğrulandı. "42 kaynak" rakamı tutarlıdır: 11 API + 31 portal.
