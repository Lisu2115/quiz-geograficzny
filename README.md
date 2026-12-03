# Quiz geograficzny

Aplikacja webowa z quizami geograficznymi napisana w czystym JavaScripcie (ES modules).

## Uruchomienie

```bash
npm install      # instalacja zależności
npm run dev      # serwer deweloperski: http://localhost:5173
npm test         # testy jednostkowe i integracyjne (Vitest)
npm run build    # wersja produkcyjna w katalogu dist/
```

## Struktura projektu

| Katalog          | Zawartość                                                         |
| ---------------- | ----------------------------------------------------------------- |
| `src/core/`      | logika niezależna od HTML: losowanie, tworzenie pytań, sesja quizu |
| `src/data/`      | dane krajów (nazwa, stolica, kontynent, kod ISO)                  |
| `src/modules/`   | moduły quizów; każdy opisuje, o co pyta i jak budować pytania     |
| `src/ui/`        | widoki (menu, pytanie, wynik) i sterowanie przejściami ekranów    |
| `tests/unit/`    | testy jednostkowe pojedynczych funkcji i klas                     |
| `tests/integration/` | testy integracyjne całego przepływu aplikacji w DOM (jsdom)   |

## Dodawanie nowego quizu

1. Utwórz plik w `src/modules/` eksportujący obiekt `{ id, title, description, buildQuestions }`.
2. Dopisz go do listy w `src/modules/index.js`.
