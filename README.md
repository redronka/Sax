# SaxPractice

Codzienna praktyka na saksofonie altowym Es. Otwórz `index.html` w przeglądarce. Pliki strony, biblioteka abcjs 6.5.2 oraz synteza dźwięku działają lokalnie. Dla trwałego zapisu i mikrofonu najlepiej użyć localhost lub HTTPS. Projekt jest statyczny i może być serwowany z katalogu głównego repozytorium przez GitHub Pages.

## Sesje

- [Pierwsze dźwięki](poziom-1.md) · 15 minut · fragmenty ćwiczeń 1 i 7.
- Kontrola palców · 30 minut · ćwiczenia 1–12.
- Obie ręce · 25 minut · ćwiczenia 13–15.
- [Poziomy 4–6](poziomy-4-6.md) · po 30 minut · ćwiczenia 16–23.
- [Poziom 7 i rozdział 2](poziomy-7-14.md) · po 30 minut · ćwiczenia 24–32.

Menu obejmuje [13 rozdziałów i 133 poziomy](PROGRAM_NAUKI.md). Dostępne są poziomy 1–14. Ocena całego programu uwzględnia wszystkie 133 poziomy. Rozdziały 9 i 13 mają [zatwierdzone uzupełnienia](UZUPELNIENIA.md).

Wybierz poziom i naciśnij **Start**. Timer obejmuje odliczenie. Nuty danego ćwiczenia powtarzają się do końca czasu. Przy bardzo wolnym tempie czas wydłuża się, aby zmieścić co najmniej jeden przebieg. **Dalej** przechodzi do następnego ćwiczenia. Automatyczne przejścia można włączyć pod odtwarzaczem. Pozostaw kartę aktywną podczas sesji.

Na rozgrzewce i przy technice domyślnie panuje cisza. Wybierz **Posłuchaj**, aby usłyszeć nuty. W melodiach i improwizacjach **Zagraj razem** ścisza głos prowadzący, **Zagraj sam** zostawia akompaniament i ewentualne muzyczne pytanie. Przykładową frazę improwizacji możesz zmieniać. Wybór słuchawek odbywa się w systemie.

Pod nutami sześć kółek oznacza po trzy główne klapy lewej i prawej ręki. Mały prostokąt oznacza klapę niskiego C pod małym palcem prawej ręki. Romb po lewej oznacza wciśniętą klapę oktawową pod lewym kciukiem od D² do C³.

Przełącznik **Metronom** pod odtwarzaczem działa w każdym trybie, również podczas gry. Wybierz **Bez dźwięku** i włącz metronom, aby słyszeć tylko puls. Metronom korzysta z tempa BPM i obejmuje odliczanie. Przeglądarka zapamiętuje ustawienie.

## Widok nut

W zwykłym widoku widzisz jedną pięciolinię. Kliknij **Pełny ekran**, aby zobaczyć także kolejne wiersze z palcowaniem. Wróć przyciskiem **Zwiń ekran** lub klawiszem Esc. Aktywny takt ma zielone tło, a strzałki obok numerów taktów przenoszą odtwarzanie na początek sąsiedniego wiersza. Płynne przewijanie respektuje systemowe ustawienie ograniczenia ruchu.

## Tuner i dane

Na pełnym ekranie lista **Pięciolinie** pozwala wybrać 2, 3 lub 4 wiersze. Wybór zapisuje się w przeglądarce. Krótsze ćwiczenia pokazują tylko dostępne wiersze. Kliknij **Tuner** na pasku nad nutami, aby włączyć lub wyłączyć mikrofon. Wskaźnik korzysta z celu ustawionego w zwykłym widoku. Środek oznacza prawidłowy strój, lewa strona dźwięk za niski, a prawa za wysoki. Poza zakresem ±50 centów znacznik pozostaje na krawędzi skali, a liczba pokazuje pełne odchylenie.

Wybierz **Tuner**, wskaż stałą nutę albo **Z nut** i włącz mikrofon. Strój odniesienia to A4 = 440 Hz. Wykres przedstawia odchylenie od celu w centach. Rozpiętość to różnica między najwyższym i najniższym odczytem w krótkim oknie. Tuner jest przeznaczony do pojedynczych dźwięków. Mikrofon wyłącza się po zamknięciu tunera. Dźwięk jest analizowany w przeglądarce bez zapisu i wysyłki.

Ocena poziomu, podpowiedzi i automatyczne przejścia są przechowywane w localStorage pod kluczem `sax.practice.v1`. Zmiana przeglądarki lub adresu strony może oznaczać osobny zapis.

## Materiały i testy

Ćwiczenia techniczne według Tadeusza Hejdy, „Szkoła na saksofon”, strony drukowane 1–13. Przed publicznym udostępnieniem sprawdź prawa do rozpowszechniania zapisu ćwiczeń. Melodie i podkłady opracowano dla tej aplikacji. Licencje abcjs w katalogu `vendor`.

Uruchom `node tests/check.cjs` z głównego katalogu repozytorium, aby sprawdzić strukturę lekcji i pomiar wysokości sygnałów testowych.
