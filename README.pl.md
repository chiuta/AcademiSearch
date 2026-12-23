# AcademiSearch

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 5.3.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna · **Offline:** do wyszukiwania potrzebny jest internet (API źródeł)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Ujednolicona akademicka wyszukiwarka w jednym pliku HTML: 42 źródła o otwartym dostępie, 8 języków interfejsu.

**Aplikacja online:** https://chiuta.github.io/AcademiSearch/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

AcademiSearch to aplikacja w jednym pliku `index.html`, która odpytuje jednocześnie kilka źródeł akademickich (artykuły, preprinty, książki, rozprawy, dane badawcze) i pokazuje wyniki we wspólnym oknie. W przypadku części źródeł wyniki są pobierane bezpośrednio przez API; dla pozostałych aplikacja oferuje bezpośredni link do strony wyszukiwania danego portalu. Zgodnie z tekstem w aplikacji źródeł jest 42: 11 z wynikami na żywo przez API i 31 portali z bezpośrednim linkiem.

## Funkcje

- Interfejs w 8 językach: rumuńskim, angielskim, francuskim, niemieckim, hiszpańskim, portugalskim, włoskim, węgierskim (przyciski RO / EN / FR / DE / ES / PT / IT / HU).
- Ustawienia wstępne wyszukiwania: „Wszystkie źródła”, „Student / Doktorant”, „Badacz / Nauczyciel akademicki”, „Książki i podręczniki”, „Źródła rumuńskie”, „Języki romańskie”.
- Panel „Włączone źródła” z indywidualnym zaznaczaniem źródeł.
- Filtry według kategorii (Artykuły, Preprint, Książki, Rozprawy, Dane) i według języka (EN, RO, FR, DE, ES, PT, IT).
- Wyniki z filtrami „Z PDF” i „Z DOI” oraz stopniowym ładowaniem wyników.
- Pole „DOI / URL” z przyciskami „Open Access” i „Unpaywall”: aplikacja szuka wersji o otwartym dostępie przez CrossRef (jeśli brak DOI), Unpaywall, OpenAIRE oraz wyszukiwanie po tytule w Unpaywall.
- Opcjonalne pola na klucz API CORE i klucz API Semantic Scholar.
- Eksport przefiltrowanych wyników do BibTeX, RIS lub CSV (plik generowany lokalnie w przeglądarce, bez żądań sieciowych). Lista autorów jest eksportowana tak, jak zwraca ją źródło (niektóre źródła ucinają listę), a pola CSV zaczynające się od `=`, `+`, `-` lub `@` są neutralizowane.
- Pole „DOI / URL” czyści prefiksy (`doi:`, `https://doi.org/`) i wyświetla czytelny komunikat, gdy format DOI jest nieprawidłowy.
- Klawisz `/` przenosi fokus do pola wyszukiwania; podpowiadane są wyszukiwania z bieżącej sesji (nic nie jest zapisywane).
- Okno „Warunki prawne i RODO (GDPR)” wyświetlane w języku interfejsu: tekst rumuński jest oryginałem; tłumaczenia na pozostałe 7 języków (11 sekcji) są automatyczne, nie dodają żadnych klauzul i **wymagają przeglądu przez specjalistę prawnego**.
- Opisy 42 źródeł (znaczniki, podpowiedzi, nagłówki sekcji i karty portali) są dostępne we wszystkich 8 językach; tłumaczenia inne niż RO i EN są automatyczne i nie zostały zweryfikowane przez rodzimych użytkowników języka.
- **Zotero (5.1.0):** przycisk „Zotero” (wyniki i biblioteka) pobiera listę jako RIS, który Zotero importuje (Plik → Importuj…). Każda karta wyniku zawiera też niewidoczne metadane COinS (`Z3988`), aby Zotero Connector mógł rozpoznać pozycje na stronie. Lokalnie, bez sieci. **Bezpośrednie wysyłanie do uruchomionego Zotero nie jest zaimplementowane i nie będzie**: lokalny konektor Zotero nasłuchuje na `127.0.0.1:23119`, a CSP strony (`connect-src` ograniczone do wymienionych hostów API) zabrania łączenia się z nim; poluzowanie CSP w celu dopuszczenia localhosta celowo nie zostało wykonane (osłabiłoby politykę dla każdego odwiedzającego i nie dałoby się tego przetestować bez prawdziwego Zotero). Zamiast tego użyj pobrania RIS albo Zotero Connector na stronie oznaczonej COinS.
- **Darmowe PDF-y zbiorczo (5.1.0):** przycisk „Darmowe PDF-y (Unpaywall)” sprawdza na żądanie do 25 przefiltrowanych wyników, które mają DOI, ale nie mają PDF (3 żądania naraz), i dołącza wyłącznie prawdziwy `url_for_pdf` z Unpaywall. Powoduje to wysłanie tych DOI do `api.unpaywall.org` (już na powyższej liście hostów); nic nie jest wysyłane, dopóki nie naciśniesz przycisku.

## Nowe funkcje (4.1.0)

- **Sortowanie według trafności** przefiltrowanych wyników w oknie wyników: wyszukiwanie lokalne (BM25, tolerancja literówek, ignorowanie znaków diakrytycznych) w już pobranych tytułach i streszczeniach; stare dopasowanie dosłowne pozostaje. Nie wykonuje żądań sieciowych.
- **„Moja biblioteka”**: przyciski zapisu/usuwania na każdej karcie; okno z wyszukiwaniem w bibliotece, eksportem BibTeX / RIS / CSV i dwuetapowym usuwaniem. Co najwyżej 500 rekordów, przechowywanych tylko w tej przeglądarce.
- Kopia zapasowa `.fff.json` (wspólny moduł „fff-kit”, lokalny, bez sieci): otwiera się z okna dialogowego pojawiającego się po kliknięciu wersji w stopce (eksport, eksport szyfrowany hasłem, import z potwierdzeniem, usunięcie danych aplikacji). Kopia obejmuje bibliotekę i język interfejsu.
- Nowe teksty biblioteki są po rumuńsku, angielsku, francusku, niemiecku, hiszpańsku, portugalsku, włosku i węgiersku; **tłumaczenia nie zostały zweryfikowane przez rodzimych użytkowników języka.**

## Instrukcja użytkownika

1. Otwórz stronę i wybierz język interfejsu w górnym rogu (RO, EN, FR, DE, ES, PT, IT, HU).
2. Wybierz ustawienie wstępne (na przykład „Student / Doktorant”) albo otwórz „Włączone źródła” i zaznacz ręcznie potrzebne źródła.
3. Opcjonalnie zawęź wyniki według KATEGORII i JĘZYKA.
4. Wpisz wyszukiwane hasło w polu wyszukiwania i naciśnij Enter lub przycisk „SZUKAJ”.
5. W oknie wyników użyj filtrów „Z PDF” / „Z DOI”; zamknij przyciskiem „Zamknij” lub klawiszem Escape.
6. Dla znanego artykułu wklej DOI lub URL w polu „DOI / URL” i naciśnij „Open Access” (lub „Unpaywall”).
7. Dla CORE i Semantic Scholar możesz wpisać klucz API i nacisnąć „Zapisz” (klucze są opcjonalne).

## Prywatność i sieć

- Lokalnie: język interfejsu jest przechowywany w `localStorage` (`academisearch.lang`); osobista biblioteka w `localStorage` (`academisearch.library`, co najwyżej 500 rekordów, nie opuszcza przeglądarki); wpisane klucze API są przechowywane w `sessionStorage` i znikają po zamknięciu karty. Aplikacja nie używa plików cookie.
- Sieć: aplikacja NIE działa offline. Przy każdym wyszukiwaniu szukane hasło jest wysyłane do aktywnych usług zewnętrznych, bezpośrednio z przeglądarki: OpenAlex, CrossRef, CORE, Semantic Scholar, arXiv, Europe PMC (ebi.ac.uk), DOAJ, Zenodo, Open Library, Internet Archive, Project Gutenberg (gutendex.com). Przy „Open Access” / „Unpaywall” kontaktowane są CrossRef, Unpaywall i OpenAIRE.
- Proxy CORS (na życzenie, domyślnie wyłączone): arXiv i Semantic Scholar są odpytywane bezpośrednio. Tylko jeśli wyraźnie zaznaczysz „Zezwól na publiczne proxy allorigins.win” (obok pól kluczy API; obowiązuje przez czas życia karty), a przeglądarka zablokuje bezpośrednie żądanie (CORS), żądanie to jest ponownie wysyłane przez `api.allorigins.win`, które widzi URL zapytania (szukane hasło). Klucze API nigdy nie przechodzą przez proxy.
- Żądania do Unpaywall zawierają adres kontaktowy operatora (`academisearch@alexio.tf`). OpenAlex w lutym 2026 zastąpił swój „polite pool” bezpłatnymi kluczami API i ignoruje `mailto`: podstawowe zapytania działają bez klucza, a własny opcjonalny klucz możesz dodać ze stopki (przechowywany tylko w tej przeglądarce).
- Portale z bezpośrednim linkiem są kontaktowane tylko wtedy, gdy otworzysz link.
- Czcionki/CDN: zweryfikowano podczas audytu (2026-10-10): z CDN nie są ładowane żadne skrypty, czcionki ani style; czcionki są wbudowane, a polityka CSP strony (`connect-src`; `script-src` z hashem, bez `unsafe-inline`) ogranicza żądania do powyższych hostów.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce. Interfejs uruchamia się lokalnie, ale wyszukiwanie wymaga połączenia z internetem.

## Historia / Dziennik zmian

### 5.1.1 — 2026-10-27
- Tylko dokumentacja: bezpośrednie wysyłanie do uruchomionego Zotero jest udokumentowane jako niezaimplementowane (CSP zabrania łączenia się z `127.0.0.1:23119` i nie została poluzowana). Brak zmian w kodzie.

### 5.1.0 — 2026-10-27
- Eksport do Zotero (RIS) i niewidoczne metadane COinS na kartach dla Zotero Connector.
- Przycisk „Darmowe PDF-y (Unpaywall)”: zbiorcze sprawdzanie (maks. 25, na żądanie) dla wyników z DOI i bez PDF.
- Obecne już od 5.0.0 (zażądał ich przegląd): deduplikacja między źródłami według DOI, przycisk Unpaywall na każdej karcie.
- Niewykonane: bezpośrednie wysyłanie do uruchomionego Zotero (wymaga testu z prawdziwym Zotero).
- Nowy test: `tests/zotero-oa.test.mjs`.

### 5.0.0 — 2026-10-26

- **Foldery badawcze** w Mojej bibliotece: tworzenie folderów (maks. 30), przenoszenie odwołań między nimi, dodawanie do każdego osobistej notatki; nowe zapisy trafiają do aktywnego folderu. Eksport folderu jako BibTeX/RIS/CSV lub **Markdown** (z notatkami). Przechowywane lokalnie.
- **Deduplikacja między źródłami**: to samo dzieło zwrócone przez kilka API jest pokazywane raz (według DOI lub, bez DOI, tytułu + roku + pierwszego autora); brakujące PDF/streszczenie/DOI są uzupełniane z innych źródeł, a karta pokazuje, gdzie jeszcze je znaleziono.
- **Sieć cytowań** (OpenAlex, na żądanie): graf odwołań i prac cytujących z listami, sumami i zapisem do biblioteki jednym kliknięciem. Pokrycie OpenAlex jest niepełne, a interfejs o tym informuje.

### 4.3.12 — 2026-10-23
- Klucze pamięci masowej mają teraz prefiks aplikacji (`academisearch.lang`, `academisearch.library`); istniejące dane (język, zapisana biblioteka) są automatycznie migrowane przy uruchomieniu, a stare kopie `.fff.json` nadal można importować.
- fff-kit 1.2.0: naprawiono pamięć masową bez prefiksu

### 4.3.10 — 2026-10-22
- fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu

### 4.3.9 — 2026-10-22
- Dostępność: wyraźna obwódka fokusu w głównym polu wyszukiwania oraz w polach DOI, klucza API, biblioteki i wyszukiwania wewnętrznego (kontrast co najmniej 3:1).

### 4.3.8 — 2026-10-22
- Cele dotykowe: przycisk „Moja biblioteka” w stopce ma teraz co najmniej 28 px wysokości (poprawka specyficzności CSS).

### 4.3.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 4.3.6 — 2026-10-22
- Status każdego źródła w oknie wyników: każde źródło API pokazuje OK, limit zapytań, przekroczenie czasu lub zablokowane/CORS, plus widoczny przycisk „Ponów nieudane źródła” z narastającym opóźnieniem (2 s, 4 s…).
- Pamięć podręczna sesji w pamięci dla wyników według źródła i zapytania (mniej błędów 429 przy powtarzanych wyszukiwaniach).
- Urządzenia mobilne: żadnego tekstu poniżej 12 px i cele dotykowe co najmniej 24 px (WCAG 2.5.8).

### 4.3.5 — 2026-10-22
- Poprawka tłumaczenia: opis (i nazwa) w panelu przejrzystości podążają teraz za językiem interfejsu.

### 4.3.4 — 2026-10-22
- Tytuł strony, licznik „Wyszukiwanie…” i aria-label wyszukiwania w bibliotece podążają teraz za językiem interfejsu.

### 19 października 2026 (v4.3.1–4.3.3)
- Opisy 42 źródeł i okno „Warunki prawne i RODO (GDPR)” zostały przetłumaczone na wszystkie 8 języków (rumuński tekst prawny pozostaje oryginałem; tłumaczenia wymagają przeglądu prawnego).
- Naprawiono: okno „Moja biblioteka” nie miało kolorów motywu (tekst nieczytelny w ciemnym motywie); teraz używa zmiennych motywu.

### 18 października 2026 (v4.2.0)
- Nowość: link wejściowy `#q=<hasło>` (np. z Nota Zero), który tylko wstępnie wypełnia pole wyszukiwania; wyszukiwanie nie startuje samo, a fragment jest usuwany z adresu po odczytaniu.

### 18 października 2026 (v4.1.1)
- Źródła, które nie pozostają już czerwone/zablokowane: arXiv (bez CORS) automatycznie przełącza się na preprinty arXiv w OpenAlex; CORE bez klucza przełącza się na OpenAIRE, następnie na repozytoria OA w OpenAlex; Semantic Scholar ponawia po błędzie 429, a potem przełącza się na OpenAlex; Gutenberg ma limit czasu 8 s i rozwiązanie zastępcze w kolekcji Gutenberg na Archive.org.
- Każde źródło ma limit czasu 30 s, a przyczyna błędu pojawia się jako podpowiedź na czerwonym znaczniku.

### 14 października 2026 (v4.1.0)
- Lokalne sortowanie według trafności w oknie wyników (FFF.search).
- „Moja biblioteka” (klucz `localStorage` `academisearch.library`) z wyszukiwaniem i eksportem BibTeX/RIS/CSV.
- Kopia zapasowa `.fff.json` przez wspólne moduły (core, label, bundle, search); wersja pokazywana w stopce.
- Nowe testy: `tests/fff-r8.test.mjs`.

### 12 października 2026 (v4.0.4)
- 4.0.4 — 2026-10-12: wersja i data ostatniej aktualizacji są pokazywane w aplikacji

### 11 października 2026 (v4.0.3)
- Naprawiono ucinanie przycisku SZUKAJ na ekranach 360 px i powiększono małe cele dotykowe (przyciski, filtry, pola wyboru).
- Klawisz „/” przenosi fokus do pola wyszukiwania; wyszukiwania z bieżącej sesji pojawiają się jako podpowiedzi (tylko w pamięci, nie są zapisywane).

### 11 października 2026 (v4.0.3)
- Bezpieczeństwo: wszystkie 34 wbudowane atrybuty `on*` zastąpiono delegowanym dyspozytorem (`data-act` + jeden nasłuchiwacz); polityka CSP używa teraz `script-src` z hashem, bez `'unsafe-inline'` dla skryptów.
- Eksport przefiltrowanych wyników do BibTeX / RIS / CSV; komunikaty we wszystkich 7 językach.
- Walidacja i czyszczenie pola DOI z dostępnym komunikatem o błędzie (`role="status"`).

### 11 października 2026 (v4.0.1)
- Dostępność: zawartość jest ujęta w <main>, źródła są teraz elementami z prawidłową rolą `checkbox` (axe: 0 naruszeń).
- Do źródeł 101books.club i Scribd Downloader dodano ostrzeżenie o prawach autorskich (opis/podpowiedź), wyjaśniające, że nie są to źródła o otwartym dostępie.
- Wersja w oknie „Warunki prawne” i data aktualizacji: 4.0.1, 11 października 2026.

## Licencja

MIT — zob. plik LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

AcademiSearch to metawyszukiwarka w jednym pliku HTML obejmująca 42 akademickie źródła o otwartym dostępie (11 z wynikami API na żywo, 31 jako portale z bezpośrednim linkiem), z interfejsem w 8 językach. Nie działa offline: wyszukiwania idą bezpośrednio z przeglądarki do API stron trzecich, a arXiv/Semantic Scholar mogą używać proxy CORS allorigins.win tylko wtedy, gdy wyraźnie zaznaczysz opcjonalne pole wyboru (domyślnie wyłączone). Przechowywany jest tylko język interfejsu (localStorage) i opcjonalne klucze API (sessionStorage). Licencja MIT. Przefiltrowane wyniki można eksportować jako BibTeX, RIS lub CSV (generowane lokalnie).

Audyt 2. rundy (2026-10-11): proxy allorigins.win stało się opcjonalne. Audyt: 2026-10-10 — zweryfikowano kod (żądania sieciowe, escapowanie wyników API, proxy CORS: klucze API są wysyłane tylko w nagłówku bezpośrednim, nigdy przez proxy), dostępność (axe) i działanie (wyszukiwanie offline: błędy źródeł są obsłużone). Liczba „42 źródła” się zgadza: 11 API + 31 portali.
