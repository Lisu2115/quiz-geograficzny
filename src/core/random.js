/**
 * Funkcje losujące. Każda przyjmuje opcjonalny generator `random`
 * (domyślnie Math.random), dzięki czemu w testach można podać
 * przewidywalny generator i otrzymać zawsze ten sam wynik.
 */

/**
 * Zwraca nową tablicę z elementami w losowej kolejności (algorytm Fishera–Yatesa).
 * Oryginalna tablica nie jest modyfikowana.
 * @param {Array} items
 * @param {() => number} [random] generator liczb z przedziału [0, 1)
 * @returns {Array}
 */
export function shuffle(items, random = Math.random) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const swapIndex = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[i]];
  }
  return shuffled;
}

/**
 * Losuje `count` różnych elementów z tablicy.
 * @param {Array} items
 * @param {number} count
 * @param {() => number} [random]
 * @returns {Array}
 * @throws {RangeError} gdy żądamy więcej elementów, niż jest w tablicy
 */
export function pickRandom(items, count, random = Math.random) {
  if (count > items.length) {
    throw new RangeError(`Nie można wylosować ${count} elementów z ${items.length}`);
  }
  return shuffle(items, random).slice(0, count);
}
