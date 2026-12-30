# kolory-sekcji

Mod do aplikacji Claude (karta Code, macOS), który pozwala od razu poznać, w jakim projekcie jesteś. Każda sekcja paska bocznego (albo folder sesji) może dostać:

- **własny kolor tła**, czyli cały motyw sesji zabarwiony na kolor sekcji, w trybie jasnym i ciemnym,
- **ikonkę w tle**: blade ikonki sekcji, większe i mniejsze, rozsypane po tle rozmowy (pad, serce, kryształ, ryba, laptop, kłódka, slime, dino, kredki, popcorn).

Sesje poboczne dziedziczą sekcję po sesji, która je uruchomiła. Ustawienia są sprawdzane co 30 sekund, więc zmiana pliku działa bez restartu.

*English: a Claude desktop app (Code tab, macOS) mod that tints each session by its sidebar section or folder and scatters a faint section icon over the background. Settings live in `~/.claude/kolory-sekcji.json`.*

## Instalacja

W terminalu, w sesji Claude Code:

```
/plugin install kolory-sekcji --marketplace JackKaKi/kolory-sekcji
```

Odpowiedz `y` na pytanie o dodanie marketplace i wybierz zakres (domyślnie user).

Z powłoki:

```
claude plugin install kolory-sekcji --marketplace JackKaKi/kolory-sekcji
```

W aplikacji desktop, gdzie `/plugin` nie działa: kliknij **+** obok pola wpisywania, potem **Plugins**, **Add marketplace** z `JackKaKi/kolory-sekcji`, a potem **Add plugin**.

## Ustawienia

Skopiuj `kolory.przyklad.json` do `~/.claude/kolory-sekcji.json` i wpisz swoje sekcje:

- `sekcje`: nazwa sekcji dokładnie jak w pasku bocznym → `"#rrggbb"` albo `{ "akcent": "#rrggbb", "tlo": "#rrggbb", "mocniej": 1–2 }` (`tlo` nadaje odcień tłu, `mocniej` mocniej je barwi),
- `foldery`: ścieżka folderu sesji → kolor (sekcja ma pierwszeństwo przed folderem),
- `odznaki`: nazwa sekcji albo ścieżka folderu → ikona w tle: `pad`, `serce`, `krysztal`, `ryba`, `laptop`, `klodka`, `slime`, `dino`, `kredki`, `popcorn`.

Sekcja bez wpisu ma zwykły motyw aplikacji.

## Komenda

`/kolor #rrggbb` ustawia kolor tej jednej sesji ręcznie, `/kolor off` przywraca zwykły motyw, a `/kolor auto` wraca do ustawień z pliku.

## Log

Decyzje moda (która sesja, jaka sekcja i jaki kolor) zapisują się w `~/.claude/kolory-sekcji.log`.

## Uwagi

Mod czyta sekcje z pliku ustawień aplikacji Claude na macOS (`~/Library/Application Support/Claude`). Do paska bocznego aplikacji mod nie ma dostępu, więc kolor i ikonki widać w samej sesji.
