# Audyt podstawowej wersji SaxPractice

**Wszystkie 133 poziomy są dostępne.** Kurs zawiera 1070 zadań w stałej kolejności. Rozgrzewka obejmuje 279 zadań, technika 525, melodia i improwizacja po 133. Poza lekcjami działa 13 paneli repertuarowych. Finał zawiera 38 tytułów, z czego 20 ma grywalne opracowania, łącznie 49 wariantów. Pełny przebieg wokalu ma „Kolęda Maryi”.

## Wyniki dla poszczególnych rozdziałów

Czas oznacza sumę czasów zapisanych w lekcjach. Panele dobrowolne i powtórki własne są poza zestawieniem. Ostatnia kolumna uwzględnia wcześniejsze utwory w najnowszym dostępnym wariancie.

| Rozdział | Poziomy | Zadania | Minuty na lekcję | Minuty łącznie | Utwory w panelu |
|---:|---|---:|---:|---:|---:|
| 1 | 1–7 | 62 | 15–30 | 190 | 3 |
| 2 | 8–14 | 43 | 30 | 210 | 7 |
| 3 | 15–22 | 59 | 30–35 | 263 | 8 |
| 4 | 23–31 | 68 | 30–40 | 319 | 11 |
| 5 | 32–46 | 114 | 30–37 | 510 | 13 |
| 6 | 47–53 | 41 | 31–35 | 226 | 14 |
| 7 | 54–66 | 98 | 30–41 | 419 | 15 |
| 8 | 67–83 | 140 | 30–35 | 550 | 17 |
| 9 | 84–94 | 103 | 30–65 | 391 | 18 |
| 10 | 95–104 | 129 | 33–37 | 348 | 19 |
| 11 | 105–115 | 73 | 30–35 | 346 | 20 |
| 12 | 116–128 | 101 | 30 | 390 | 20 |
| 13 | 129–133 | 39 | 30 | 150 | 20 |

**Łącznie 71 godzin i 52 minuty.** Dwie lekcje są krótsze niż 30 minut, 45 trwa dokładnie pół godziny, 86 jest dłuższych. [Program](PROGRAM_NAUKI.md) traktuje 30 minut orientacyjnie. Warto wyznaczyć miejsca przerwania na poziomach 31, 63, 93 i 94 (40, 41, 43 i 65 minut). Na poziomie 94 można rozłożyć 24 zadania techniczne na trzy spotkania po osiem. Czasy i kolejność pozostały bez zmian.

## Materiał źródłowy i kontrola techniczna

- W części technicznej można zidentyfikować 254 numery z zakresu 1–256 na podstawie pól ćwiczeń lub tytułów. Brakuje oryginalnych 207 i 208. Zgodnie z [uzupełnieniami](UZUPELNIENIA.md) autorskie zadania techniczne występują tylko na poziomach 90–92 i 129–133. Fragmenty 206 i 256 pozostają oddzielne. Dłuższe etiudy nadal wymagają pracy z książką.
- Testy uruchomione przez `node tests/check.cjs` przeszły. Obejmują m.in. kompletność ćwiczeń 1–32 względem danych kursu, długość pętli, powiązania nut, palcowanie, akordy, porównanie wysokości i rytmu z odczytem ABC, transpozycję, tuner na sygnałach syntetycznych, kolejność części i dostępność wariantów w panelach.
- W lokalnym Chrome otwarto każde z 1070 zadań oraz 49 wariantów repertuaru i sprawdzono obecność SVG pięciolinii. Sprawdzono stan podglądu i komunikatów dla 59 widoków partii, wyszukiwanie „Gwiezdne wojny” i uruchomienie trzech temp marsza z Finału.
- Do dalszej kontroli pozostają porównanie każdej nuty i artykulacji z oryginalnym PDF, odsłuch względem nagrań, sprawdzenie wszystkich linków, czytelność każdego taktu na telefonie, test mikrofonu, rzeczywistego brzmienia sekcji i trwałości danych po ponownym uruchomieniu przeglądarki. Obecność pięciolinii nie przesądza o jakości składu.

## Kolejność rozbudowy Finału

**1. Dokończyć tytuły z grywalnym materiałem.** Przyjąć [standard pełnego wykonania](REPERTUAR.md#finał-kursu). Wersje ćwiczebne pozostają dostępne. Prywatne pliki PDF nie zmieniają stanu opracowania kursowego.

| Utwór | Poziomy z fragmentami | Następna praca |
|---|---|---|
| Marsz Imperialny | 6, 14, 48 | Zweryfikować frazy z nagraniem. Dodać wstęp, resztę tematu, rozwinięcie, powroty i zakończenie. |
| Kolęda Maryi | 3, 8, 17, 26, 36, 53, 61, 71, 91, 102 | Zachować 224 takty wokalu w dwóch tonacjach. Wydzielić motywy instrumentalne. |
| Right Here Waiting | 4, 10, 16, 95 | Rozwinąć refren, dodać zwrotki, przejścia i odpowiedzi fortepianu. |
| El Dorado | 10, 23, 45, 47, 82 | Do wstępu trąbki dodać pełny wokal oraz powroty motywu. |
| Star Trek | 10, 31, 56, 87 | Połączyć fanfarę, temat główny i zakończenie. |
| Star Wars, Main Title | 11, 20, 40, 49, 54 | Uzupełnić przedtakt, część środkową i powrót tematu. |
| Różowa Pantera | 39, 67, 84, 97 | Sprawdzić rytm, uzupełnić dalsze frazy i zakończenie. |
| Oda do radości | 8 | Rozwinąć uproszczony temat w pełną wybraną wersję. |
| Jingle Bells | 48 | Dodać zwrotkę i powtórzenia refrenu. |
| Amazing Grace | 96 | Rozpisać kolejne przebiegi melodii i zakończenie. |

**2. Opracować 18 pozycji bez grywalnego fragmentu.** Podane poziomy to plan pierwszej próby. Każdy tytuł wymaga wyboru wykonania, prostej frazy, trudniejszej wersji, wszystkich części wokalnych i instrumentalnych oraz wspólnego przebiegu.

| Etap | Tytuły i proponowane poziomy |
|---|---|
| Rozdział 1 | Chciałbym panią na święta (6), Streets of London (7) |
| Rozdział 2 | Father and Son (8), Song for a Winter’s Night (9), Candle in the Wind (12), Vuela Alto (13), Go the Distance (14) |
| Rozdział 3 | Without Question (15), Someday Out of the Blue (16), Our House (16), Colors of the Wind (17), A Whole New World (18), How Far I’ll Go (19), Libertad (20), Perfect (21), Touch the Sky (22) |
| Rozdział 4 | Proud Corazón (24), Waiting on a Miracle (27) |

**3. Zachować wyjątek podręcznikowy.** Bez obowiązku pełnej aranżacji pozostają When the Saints Go Marching In, ’O sole mio, La Paloma, Walc Brahmsa, Karlik, Aria Adeli, Autumn Leaves, Summertime, Czardasz i Karnawał wenecki. Ich nuty pochodzą z zadań technicznych. Oda do radości, Jingle Bells i Amazing Grace mają własne zapisy w katalogu, dlatego objęto je planem.
